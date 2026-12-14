// ============================================================
// 檔案名稱：SplitEnding.tsx
// 中文名稱：結尾資源面板
// 功能說明：網頁版最後一步 ↓ 彈出：PDF 下載、住宿聯絡、地圖導航
// 所屬模組：components
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================
import "./SplitEnding.css";
import { RouteMap } from "./RouteMap";
import { ROUTE_DAYS } from "../registry/routeDays";

interface Props { baseUrl: string; }

/** 單一地圖連結 pill。 */
function MapLink({ href, label }: { href: string; label: string }) {
  return (
    <a className="se-map-link" href={href} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
      {label}
    </a>
  );
}

export const MAPS: [string, string][] = [
  ["VALUE THE HOTEL 名取", "VALUE THE HOTEL Sendai Natori"],
  ["Hotel Montoview 米澤", "Hotel Montoview Yonezawa"],
  ["天元台高原滑雪場", "Tengendai Kogen Ski Resort Yonezawa"],
  ["藏王溫泉滑雪場", "Zao Onsen Ski Resort"],
  ["仙台國分町大露台酒店", "Hotel Grand Terrace Sendai Kokubuncho"],
  ["Grandeco Snow Resort", "Grandeco Snow Resort Urabandai"],
  ["星野貓魔北區", "Hoshino Resorts Nekoma Mountain Ski Resort"],
  ["郡山康福特酒店", "Comfort Hotel Koriyama"],
  ["三井 Outlet Park 仙台港", "Mitsui Outlet Park Sendai Port"],
  ["仙台機場", "Sendai Airport"],
];

/** 雪況・即時資訊快捷（天元台雪況、藏王雪況、裏磐梯 Grandeco 山頂即時影像）。 */
export const LIVE_LINKS = [
  { label: "天元台 雪況・纜車運行", short: "天元台雪況", icon: "❄️", href: "https://www.winter.tengendai.jp/" },
  { label: "藏王溫泉滑雪場 雪況", short: "藏王雪況", icon: "🏔️", href: "https://zaomountainresort.com/ski/" },
  { label: "Grandeco 山頂即時影像", short: "山頂 Live", icon: "📷", href: "https://camera.en-hotel.com/img/cam4.jpg" },
];

/** 對外版行程 PDF（已去除訂單編號、金額、取消規範與個人電話）。 */
export const PDF_FILE = "仙台米澤天元台滑雪PlanC行程_對外版.pdf";

/** 各雪場官方網站（雪況與雪道開放以官網為準）。 */
export const RESORT_LINKS: [string, string][] = [
  ["天元台官網（雪況）", "https://www.winter.tengendai.jp/"],
  ["藏王溫泉滑雪場官網", "https://zaomountainresort.com/ski/"],
  ["Grandeco 官網", "https://grandecoresort.co.jp/snow/"],
  ["貓魔 雪道・纜車", "https://en.nekoma.co.jp/liftguide/"],
];

/** 結尾面板：左封面 END、右資源。 */
export function SplitEnding({ baseUrl }: Props) {
  return (
    <div className="se-root">
      <div className="se-left">
        <img className="se-bg-img" src={`${baseUrl}images/cover.jpg`} alt="" />
        <div className="se-bg-gradient" />
        <div className="se-left-content">
          <div className="se-end-tag">END</div>
          <div className="se-end-title">米澤出發，雪況見真章。</div>
          <div className="se-end-date">2026 · 12 · 20 — 24</div>
        </div>
      </div>
      <div className="se-right">
        <div className="se-right-content">
          <div className="se-block">
            <div className="se-block-label">行程手冊</div>
            <a className="se-pdf-btn" href={`${baseUrl}${PDF_FILE}`} download={PDF_FILE}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true"><path d="M19 9h-4V3H9v6H5l7 7 7-7zm-8 2V5h2v6h1.17L12 13.17 9.83 11H11zm-6 7h14v2H5v-2z"/></svg>
              下載 Plan C 行程 PDF
            </a>
          </div>
          <div className="se-block">
            <div className="se-block-label">住宿聯絡</div>
            <div className="se-hotel-card">
              <div className="se-hotel-name">名取仙台經濟酒店 VALUE THE HOTEL</div>
              <div className="se-hotel-phone">12/20 · 名取市上余田字千刈田 555-1 · +81 22-383-8567</div>
            </div>
            <div className="se-hotel-card">
              <div className="se-hotel-name">Hotel Montoview Yonezawa（ホテルモントビュー米沢）</div>
              <div className="se-hotel-phone">12/21–12/23 連住 2 晚 · 米澤市門東町 3-3-1 · +81 238-21-3211</div>
            </div>
            <div className="se-hotel-card">
              <div className="se-hotel-name">C-1 北上藏王：仙台國分町大露台酒店</div>
              <div className="se-hotel-phone">12/23 · 仙台市青葉區國分町 2-2-2（保留原訂或重訂仙台市區）</div>
            </div>
            <div className="se-hotel-card">
              <div className="se-hotel-name">C-2 南下裏磐梯：郡山康福特酒店</div>
              <div className="se-hotel-phone">12/23 · 郡山市方八町 2-2-22 · 站前東口步行約 3 分 · +81 24-941-2911</div>
            </div>
          </div>
          <div className="se-block">
            <div className="se-block-label">每日路線圖</div>
            <RouteMap days={ROUTE_DAYS} />
          </div>
          <div className="se-block">
            <div className="se-block-label">雪況・即時資訊</div>
            <div className="se-maps">
              {LIVE_LINKS.map(l => (
                <a key={l.href} className="se-map-link" href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.icon} {l.label} ↗
                </a>
              ))}
            </div>
          </div>
          <div className="se-block">
            <div className="se-block-label">雪場官網・雪況</div>
            <div className="se-maps">
              {RESORT_LINKS.map(([label, href]) => (
                <a key={href} className="se-map-link" href={href} target="_blank" rel="noopener noreferrer">🌐 {label}</a>
              ))}
            </div>
          </div>
          <div className="se-block">
            <div className="se-block-label">地圖導航</div>
            <div className="se-maps">
              {MAPS.map(([label, q]) => (
                <MapLink key={label} href={`https://maps.google.com/?q=${encodeURIComponent(q)}`} label={label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
