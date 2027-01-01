// ============================================================
// 檔案名稱：SplitEnding.tsx
// 中文名稱：結尾資源面板
// 功能說明：網頁版最後一步 ↓ 彈出：每日路線與住宿地圖
// 所屬模組：components
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================

import "./SplitEnding.css";
import { RouteMap } from "./RouteMap";
import { DateNav } from "./DateNav";
import { CHAPTERS } from "../registry/chapters";
import { PDF_FILE, placeUrl } from "../registry/trip";

const DAYS = CHAPTERS.filter(c => c.id.startsWith("day"));

/** 結尾面板：左封面 END、右每日路線與住宿。 */
export function SplitEnding({ baseUrl }: { baseUrl: string }) {
  return (
    <div className="se-root" data-no-advance>
      <div className="se-left">
        <img className="se-bg-img" src={`${baseUrl}images/cover.jpg`} alt="" />
        <div className="se-bg-gradient" />
        <div className="se-left-content">
          <div className="se-end-tag">END</div>
          <div className="se-end-title">北海道，下次再來。</div>
          <div className="se-end-date">2025 · 12 · 06 — 11</div>
        </div>
      </div>
      <div className="se-right">
        <div className="se-right-content">
          <div className="se-block">
            <div className="se-block-label">行程手冊</div>
            <a className="se-pdf-btn" href={`${baseUrl}${PDF_FILE}`} download={PDF_FILE}>⬇️ 下載行程回憶錄 PDF</a>
          </div>
          <div className="se-block">
            <div className="se-block-label">全程路線圖</div>
            <div className="se-map-fig">
              <a href={`${baseUrl}images/map.jpg`} target="_blank" rel="noopener noreferrer"><img className="se-map-img" src={`${baseUrl}images/map.jpg`} alt="六天五夜路線圖（點開放大）" /></a>
              <RouteMap />
            </div>
          </div>
          <div className="se-block se-map-fig"><DateNav /></div>
          <div className="se-block">
            <div className="se-block-label">住宿</div>
            {DAYS.map(d => d.data.meta.hotel && (
              <div key={d.id} className="se-hotel-card">
                <div className="se-hotel-name">
                  <a className="se-map-link" href={placeUrl(d.data.meta.hotel[1])} target="_blank" rel="noopener noreferrer">📍 {d.data.meta.hotel[0]}</a>
                </div>
                <div className="se-hotel-phone">{d.data.meta.dtag}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
