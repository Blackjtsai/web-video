// ============================================================
// 檔案名稱：RouteMap.tsx
// 中文名稱：每日路線示意圖
// 功能說明：以 SVG 畫出每日行車路線（OSM 道路折線簡化）並提供 Google Maps 導航連結按鈕
// 所屬模組：components
// 建立日期：2026-12-14
// 修改日期：2026-12-14
// 開發者　：Claude
// ============================================================
import { useState } from "react";
import "./RouteMap.css";
import { GEO_LEGS, GEO_PLACES } from "../registry/routeGeo";

/** 站點：顯示名稱＋Google Maps 搜尋字串。 */
export interface RoutePlace { key: string; name: string; q: string }
/** 一天（或一個分支）的路線：依序經過的站點。 */
export interface RouteDay { id: string; label: string; sub: string; stops: RoutePlace[] }

/** 取某段折線；若資料只有反向段則反轉，皆無則回傳兩端直線。 */
function legPoints(a: string, b: string): [number, number][] {
  const f = GEO_LEGS[`${a}-${b}`];
  if (f) return f;
  const r = GEO_LEGS[`${b}-${a}`];
  if (r) return [...r].reverse();
  return [GEO_PLACES[a]!, GEO_PLACES[b]!];
}

/** Google Maps 導航連結（起點、終點、途經點；駕車）。 */
export function gmapsDirUrl(stops: RoutePlace[]): string {
  const o = stops[0]!, d = stops[stops.length - 1]!, mid = stops.slice(1, -1);
  const p = new URLSearchParams({ api: "1", origin: o.q, destination: d.q, travelmode: "driving" });
  if (mid.length) p.set("waypoints", mid.map(s => s.q).join("|"));
  return `https://www.google.com/maps/dir/?${p.toString()}`;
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
  const nodes = day.stops.map((s, i) => ({ s, i, xy: pr(GEO_PLACES[s.key]!) }));
  return (
    <svg className="rm-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${day.label} 路線示意圖`}>
      <defs><pattern id="rm-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="var(--rule)" strokeWidth="0.6" /></pattern></defs>
      <rect width={W} height={H} fill="url(#rm-grid)" />
      {segs.map((pts, i) => <path key={i} d={line(pts)} className="rm-road" />)}
      {nodes.map(({ s, i, xy }) => {
        const right = xy[0] < W / 2;
        const tx = right ? xy[0] + 14 : xy[0] - 14;
        const ty = xy[1] + (i % 2 ? 16 : -10);
        return (
          <g key={s.key + i}>
            <circle cx={xy[0]} cy={xy[1]} r="9" className="rm-node" />
            <text x={xy[0]} y={xy[1] + 4} textAnchor="middle" className="rm-num">{i + 1}</text>
            <text x={tx} y={ty} textAnchor={right ? "start" : "end"} className="rm-label">{s.name}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** 路線圖區塊：上方日期切換、中間示意圖、下方 Google Maps 導航按鈕。 */
export function RouteMap({ days }: { days: RouteDay[] }) {
  const [sel, setSel] = useState(0);
  const day = days[sel]!;
  return (
    <div className="rm">
      <div className="rm-tabs">
        {days.map((d, i) => (
          <button key={d.id} type="button" className={`rm-tab${i === sel ? " is-on" : ""}`} onClick={() => setSel(i)}>{d.label}</button>
        ))}
      </div>
      <div className="rm-sub">{day.sub}</div>
      <RouteSvg day={day} />
      <div className="rm-stops">{day.stops.map((s, i) => <span key={s.key + i}>{i + 1}. {s.name}</span>)}</div>
      <a className="rm-go" href={gmapsDirUrl(day.stops)} target="_blank" rel="noopener noreferrer">🗺️ 在 Google Maps 開啟路線 ↗</a>
      <div className="rm-note">示意圖：道路形狀取自 OpenStreetMap，實際路況與時間請以 Google Maps 為準。© OpenStreetMap contributors</div>
    </div>
  );
}
