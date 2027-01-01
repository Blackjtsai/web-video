// ============================================================
// 檔案名稱：RouteMap.tsx
// 中文名稱：每日路線圖
// 功能說明：日期分頁＋沿道路折線的 SVG 路線圖＋Google Maps 按鈕（沿用米澤備案C版型）
// 所屬模組：components
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================
import { useState } from "react";
import "./RouteMap.css";
import { GEO_LEGS, GEO_PLACES } from "../registry/routeGeo";
import { CHAPTERS } from "../registry/chapters";
import { type MapRef, routeUrl } from "../registry/trip";

interface RoutePlace { key: string; name: string; q: string }
interface RouteDay { id: string; label: string; sub: string; stops: RoutePlace[] }

/** 取某段折線；若資料只有反向段則反轉，皆無則回傳兩端直線。 */
function legPoints(a: string, b: string): [number, number][] {
  const f = GEO_LEGS[`${a}-${b}`];
  if (f) return f;
  const r = GEO_LEGS[`${b}-${a}`];
  if (r) return [...r].reverse();
  return [GEO_PLACES[a]!, GEO_PLACES[b]!];
}

const W = 360, H = 250, PAD = 38;

/** 單日路線 SVG：等距投影（依緯度修正經度），站點編號圓點＋名稱，折線為實際道路形狀。 */
function RouteSvg({ day }: { day: RouteDay }) {
  const segs: [number, number][][] = [];
  for (let i = 0; i < day.stops.length - 1; i++) segs.push(legPoints(day.stops[i]!.key, day.stops[i + 1]!.key));
  const all = segs.flat();
  const lat0 = all.reduce((s, p) => s + p[1], 0) / all.length;
  const kx = Math.cos((lat0 * Math.PI) / 180);
  const xs = all.map(p => p[0] * kx), ys = all.map(p => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const sc = Math.min((W - PAD * 2) / Math.max(maxX - minX, 1e-6), (H - PAD * 2) / Math.max(maxY - minY, 1e-6));
  const ox = (W - (maxX - minX) * sc) / 2, oy = (H - (maxY - minY) * sc) / 2;
  const pr = (p: [number, number]): [number, number] => [ox + (p[0] * kx - minX) * sc, H - (oy + (p[1] - minY) * sc)];
  const line = (pts: [number, number][]) => pts.map((p, i) => { const [x, y] = pr(p); return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ");
  const nodes: { s: RoutePlace; n: number[]; xy: [number, number] }[] = [];
  day.stops.forEach((s, i) => {
    if (day.stops.findIndex(o => o.key === s.key) !== i) return; // 回到起點不重畫
    const xy = pr(GEO_PLACES[s.key]!);
    const near = nodes.find(m => Math.hypot(m.xy[0] - xy[0], m.xy[1] - xy[1]) < 22);
    if (near) near.n.push(i + 1); else nodes.push({ s, n: [i + 1], xy });
  });
  return (
    <svg className="rm-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${day.label} 路線示意圖`}>
      <defs><pattern id="rm-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="var(--rule)" strokeWidth="0.6" /></pattern></defs>
      <rect width={W} height={H} fill="url(#rm-grid)" />
      {segs.map((pts, i) => <path key={i} d={line(pts)} className="rm-road" />)}
      {nodes.map(({ s, n, xy }, i) => {
        // 左側緊鄰另一站時，標籤改放右邊，避免壓到圓點
        const right = xy[0] < W / 2 || nodes.some(o => o.xy[0] < xy[0] && xy[0] - o.xy[0] < 90 && Math.abs(o.xy[1] - xy[1]) < 22);
        const half = 9 + (n.length - 1) * 7;
        return (
          <g key={s.key}>
            <rect x={xy[0] - half} y={xy[1] - 9} width={half * 2} height={18} rx={9} className="rm-node" />
            <text x={xy[0]} y={xy[1] + 4} textAnchor="middle" className="rm-num">{n.join("·")}</text>
            <text x={right ? xy[0] + half + 5 : xy[0] - half - 5} y={xy[1] + (i % 2 ? 16 : -10)} textAnchor={right ? "start" : "end"} className="rm-label">{s.name}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** 停靠點短名。 */
const SHORT: Record<string, string> = {
  CTS: "新千歲機場", MART: "手宮超市", OT: "小樽飯店", KOK: "札幌國際", ASA: "朝里殿", TEI: "手稻雪場",
  HNK: "ほのか溫泉", OSH: "忍路漁港", HANA: "HANAZONO", DIN: "俱知安晚餐", KUT: "二世谷飯店",
  HIR: "Grand Hirafu", NAK: "中山峠", PARK: "札幌公園飯店",
};

/** 停靠點查詢字串 → 幾何資料的站點代號。 */
function keyOf(q: string): string {
  if (q === "New Chitose Airport") return "CTS";
  const [lat, lon] = q.split(",").map(Number);
  const hit = Object.entries(GEO_PLACES).find(([, [x, y]]) => Math.abs(x - lon!) < 1e-3 && Math.abs(y - lat!) < 1e-3);
  if (!hit) throw new Error(`routeGeo 缺站點：${q}`);
  return hit[0];
}

/** 由各日章節資料組出路線（於 render 時呼叫，避開循環引用）。 */
function routeDays(): RouteDay[] {
  return CHAPTERS.filter(c => c.id.startsWith("day")).map(c => {
    const { dtag, dtitle, route } = c.data.meta;
    return {
      id: c.id, label: c.title, sub: `${dtag.match(/\d\d\.\d\d/)![0].replace(".", "/")} ${dtitle}`,
      stops: route.map(([, q]) => { const key = keyOf(q); return { key, name: SHORT[key]!, q }; }),
    };
  });
}

/** 路線圖區塊：日期分頁、路線圖、Google Maps 按鈕。only=只顯示某天（不出分頁）；initial=預設天。 */
export function RouteMap({ only, initial }: { only?: string; initial?: string }) {
  const all = routeDays();
  const days = only ? all.filter(d => d.id === only) : all;
  const [sel, setSel] = useState(() => Math.max(0, days.findIndex(d => d.id === initial)));
  const day = days[sel]!;
  return (
    <div className="rm" data-no-advance>
      {days.length > 1 && (
        <div className="rm-tabs">
          {days.map((d, i) => (
            <button key={d.id} type="button" className={`rm-tab${i === sel ? " is-on" : ""}`} onClick={() => setSel(i)}>{d.label}</button>
          ))}
        </div>
      )}
      <div className="rm-sub">{day.sub}</div>
      <RouteSvg day={day} />
      <div className="rm-stops">{day.stops.map((s, i) => <span key={s.key + i}>{i + 1}. {s.name}</span>)}</div>
      <a className="rm-go" href={routeUrl(day.stops.map(s => [s.name, s.q] as MapRef))} target="_blank" rel="noopener noreferrer">🗺️ 在 Google Maps 開啟路線 ↗</a>
      <div className="rm-note">示意圖：道路形狀取自 OpenStreetMap，實際路況與時間請以 Google Maps 為準。© OpenStreetMap contributors</div>
    </div>
  );
}
