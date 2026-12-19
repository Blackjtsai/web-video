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
  ["裏磐梯湖畔渡假村 五色之森", "Urabandai Lake Resort Goshiki no Mori"],
  ["Grandeco Snow Resort", "Grandeco Snow Resort Urabandai"],
  ["星野貓魔北區", "Hoshino Resorts Nekoma Mountain Ski Resort"],
  ["7-Eleven 裏磐梯店", "7-Eleven Urabandai"],
  ["York Benimaru 豬苗代", "York Benimaru Inawashiro"],
  ["郡山康福特酒店", "Comfort Hotel Koriyama"],
  ["郡山站", "Koriyama Station"],
  ["三井 Outlet Park 仙台港", "Mitsui Outlet Park Sendai Port"],
  ["仙台機場", "Sendai Airport"],
];

/** 雪況・即時資訊快捷（全日本雪況地圖、Grandeco 雪道開放公告、貓魔雪道・纜車）。 */
export const LIVE_LINKS = [
  { label: "全日本雪況地圖", short: "全日本雪況", icon: "🗾", href: "https://weathernews.jp/ski/search_map.html" },
  { label: "Grandeco 雪道開放情報", short: "Grandeco 雪況", icon: "❄️", href: "https://grandecoresort.co.jp/snow/" },
  { label: "貓魔 雪道・纜車開放", short: "貓魔雪況", icon: "🎿", href: "https://en.nekoma.co.jp/liftguide/" },
];

/** 對外版行程 PDF（已去除訂單編號、金額、取消規範與個人電話）。 */
export const PDF_FILE = "仙台裏磐梯滑雪PlanD行程_對外版.pdf";

/** 三個雪場的官方網站（雪況與雪道開放以官網為準）。 */
export const RESORT_LINKS: [string, string][] = [
  ["Grandeco 官網", "https://grandecoresort.co.jp/snow/"],
  ["貓魔官網", "https://www.nekoma.co.jp/"],
  ["貓魔 雪道・纜車", "https://en.nekoma.co.jp/liftguide/"],
];

/** 線上買票連結（貓魔為官網委託的 Asoview 售票頁；Grandeco 為官方 webket）。價格以官網為準。 */
export const TICKET_LINKS: { label: string; note: string; href: string }[] = [
  { label: "貓魔 雪友特惠 1 日券", note: "大人 ¥4,400・12/14–12/25 任選 1 天・僅網購", href: "https://www.asoview.com/channel/ticket/pTBE36Vrvg/ticket0000060487/" },
  { label: "貓魔 WEB 1 日券", note: "大人 ¥5,900（現場 ¥6,500）", href: "https://www.asoview.com/channel-lp/160962-nekoma-mountain/#tickets" },
  { label: "貓魔 雪票價格說明（官網）", note: "現場窗口與年齡別價格", href: "https://www.nekoma.co.jp/price/" },
  { label: "Grandeco 線上買票（平日）", note: "官方 webket 售票", href: "https://webket.jp/pc/ticket/index?fc=00436&ac=5063" },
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
          <div className="se-end-title">雪道見，單板出發。</div>
          <div className="se-end-date">2026 · 12 · 20 — 24</div>
        </div>
      </div>
      <div className="se-right">
        <div className="se-right-content">
          <div className="se-block">
            <div className="se-block-label">行程手冊</div>
            <a className="se-pdf-btn" href={`${baseUrl}${PDF_FILE}`} download={PDF_FILE}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true"><path d="M19 9h-4V3H9v6H5l7 7 7-7zm-8 2V5h2v6h1.17L12 13.17 9.83 11H11zm-6 7h14v2H5v-2z"/></svg>
              下載 Plan D 行程 PDF
            </a>
          </div>
          <div className="se-block">
            <div className="se-block-label">住宿聯絡</div>
            <div className="se-hotel-card">
              <div className="se-hotel-name">名取仙台經濟酒店 VALUE THE HOTEL</div>
              <div className="se-hotel-phone">12/20 · 名取市上余田字千刈田 555-1 · +81 22-383-8567</div>
            </div>
            <div className="se-hotel-card">
              <div className="se-hotel-name">裏磐梯湖畔渡假村 五色之森 Urabandai Lake Resort Goshiki no Mori</div>
              <div className="se-hotel-phone">12/21–12/23 連住 2 晚 · 北塩原村桧原字湯平山 1171-1 · +81 241-37-1114</div>
            </div>
            <div className="se-hotel-card">
              <div className="se-hotel-name">郡山康福特酒店 Comfort Hotel Koriyama</div>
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
            <div className="se-block-label">🎫 線上買票（價格以官網為準）</div>
            <div className="se-maps">
              {TICKET_LINKS.map(t => (
                <a key={t.href} className="se-map-link" href={t.href} target="_blank" rel="noopener noreferrer">🎫 {t.label}・{t.note}</a>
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
