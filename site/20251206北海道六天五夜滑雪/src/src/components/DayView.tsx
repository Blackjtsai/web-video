// ============================================================
// 檔案名稱：DayView.tsx
// 中文名稱：章節畫面
// 功能說明：網頁版通用章節：左照片、右當下時刻＋當日時間軸＋路線按鈕
// 所屬模組：components
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================

import { useState } from "react";
import type { ChapterStepProps } from "../registry/types";
import { type ChapterData, placeUrl } from "../registry/trip";
import { createPortal } from "react-dom";
import { Lightbox } from "./Lightbox";
import { RouteMap } from "./RouteMap";
import { DateNav } from "./DateNav";
import "./DayView.css";

/** 由章節資料產生簡報章節元件。 */
export function makeChapter({ meta, steps }: ChapterData) {
  return function DayView({ step }: ChapterStepProps) {
    const [zoom, setZoom] = useState<string | null>(null);
    const [mapOpen, setMapOpen] = useState(false);
    const st = steps[step] ?? steps[0]!;
    const hasRoute = meta.route.length > 1;
    const dayId = `day${meta.dtag.match(/DAY (\d)/)?.[1]}`;
    const url = (n: string) => `${import.meta.env.BASE_URL}images/${n}.jpg`;
    return (
      <div className="dv">
        <div className={`dv-photos dv-photos--${st.photos.length}`} key={`p${step}`}>
          {st.photos.length === 0 && <div className="dv-map"><RouteMap only={dayId} /></div>}
          {st.photos.map(n => (
            <button key={n} className="dv-photo" onClick={() => setZoom(url(n))} aria-label="放大照片">
              <img className="dv-photo-bg" src={url(n)} alt="" aria-hidden />
              <img className="dv-photo-img" src={url(n)} alt={st.title} />
            </button>
          ))}
        </div>
        <div className="dv-side">
          <div className="dv-dtag">{meta.dtag}</div>
          <div className="dv-dtitle">{meta.dtitle}</div>
          {hasRoute && <div className="dv-dates"><DateNav current={meta.dtag} /></div>}
          {hasRoute && (
            <div className="dv-actions">
              <button className="dv-route dv-route--map" onClick={() => setMapOpen(true)}>🧭 路線圖</button>
            </div>
          )}
          <div className="dv-now" key={`n${step}`}>
            <div className="dv-meta">{st.time && <b>{st.time}</b>}<span>{st.tag}</span></div>
            <div className="dv-title">{st.title}</div>
            <div className="dv-note">{st.note}</div>
            {st.place && (
              <a className="dv-place" href={placeUrl(st.place[1])} target="_blank" rel="noopener noreferrer">📍 {st.place[0]}</a>
            )}
          </div>
          <ol className="dv-line">
            {steps.map((s, i) => (
              <li key={i} className={i === step ? "on" : i < step ? "done" : ""}><span>{s.time || s.tag}</span>{s.title}</li>
            ))}
          </ol>
        </div>
        {mapOpen && createPortal(
          <div className="dv-modal" data-no-advance onClick={e => { e.stopPropagation(); setMapOpen(false); }}>
            <div className="dv-modal-box" onClick={e => e.stopPropagation()}><RouteMap initial={dayId} /></div>
          </div>,
          document.body,
        )}
        {zoom && <Lightbox src={zoom} onClose={() => setZoom(null)} />}
      </div>
    );
  };
}
