// ============================================================
// 檔案名稱：DateNav.tsx
// 中文名稱：日期導航列
// 功能說明：點日期直接開啟當日 Google Maps 路線（網頁版、手機版、結尾頁共用）
// 所屬模組：components
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================
import { CHAPTERS } from "../registry/chapters";
import { routeUrl } from "../registry/trip";
import "./DateNav.css";

/** 六天日期鈕；current 為目前章節的 dtag，用來標示當天。 */
export function DateNav({ current }: { current?: string }) {
  return (
    <nav className="dn" aria-label="每日 Google Maps 路線">
      <div className="dn-label">🗺️ 點日期開 Google Maps 路線</div>
      <div className="dn-row">
        {CHAPTERS.filter(c => c.id.startsWith("day")).map(c => {
          const { dtag, route } = c.data.meta;
          const date = dtag.match(/(\d\d)\.(\d\d)/)!;
          return (
            <a key={c.id} className={`dn-day${dtag === current ? " on" : ""}`} href={routeUrl(route)} target="_blank" rel="noopener noreferrer">
              <b>{date[1]}/{date[2]}</b><span>{c.title}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
