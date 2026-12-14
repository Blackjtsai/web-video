// ============================================================
// 檔案名稱：Day3.tsx
// 中文名稱：Day 3章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 與 step kind 渲染）
// 所屬模組：chapters/05-day3
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import "./Day3.css";
import { meta, steps } from "./data";
import { TrailChart } from "../../components/TrailChart";

interface Props { step: number; }

/** Day 3章節：依 step 與步驟 kind（hero / route / list / stat / cards）渲染。 */
export default function Day3({ step }: Props) {
  const st = steps[step];
  if (!st) return null;
  return (
    <div className="d3-stage">
      {meta.dtag && (
        <div className="d3-header">
          <div className="d3-day-tag">{meta.dtag}</div>
          <div className="d3-day-title">{meta.dtitle}</div>
        </div>
      )}
      {st.kind === "hero" && (
        <div className="d3-hero" key={step}>
          <div className="d3-tag">{st.tag}</div>
          <div className="d3-hero-title">{st.title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="d3-sub">{st.sub}</div>
          <div className="d3-chips">{st.chips.map(c => <span key={c} className="d3-chip">{c}</span>)}</div>
        </div>
      )}
      {st.kind === "route" && (
        <div className="d3-route" key={step}>
          <div className="d3-tag">{st.tag}</div>
          <div className="d3-strip">
            <div className="d3-node"><div className="d3-city">{st.a[0]}</div><div className="d3-time">{st.a[1]}</div></div>
            <div className="d3-mid"><div className="d3-line" /><div className="d3-km">{st.mid}</div></div>
            <div className="d3-node d3-node--r"><div className="d3-city">{st.b[0]}</div><div className="d3-time">{st.b[1]}</div></div>
          </div>
          <div className="d3-note">{st.note}</div>
        </div>
      )}
      {st.kind === "list" && (
        <div className="d3-list" key={step}>
          <div className="d3-tag">{st.tag}</div>
          <div className="d3-big-title">{st.title}</div>
          <div className="d3-rows">{st.items.map(([a, b], j) => (
            <div key={j} className="d3-row" style={{ animationDelay: `${j * 90}ms` }}><div className="d3-row-a">{a}</div><div className="d3-row-b">{b}</div></div>
          ))}</div>
        </div>
      )}
      {st.kind === "stat" && (
        <div className="d3-stat" key={step}>
          <div className="d3-tag">{st.tag}</div>
          <div className="d3-bignum">{st.big}</div>
          <div className="d3-big-title">{st.title}</div>
          <div className="d3-sub">{st.sub}</div>
          {st.extra && <div className="d3-rows">{st.extra.map((e, j) => <div key={j} className="d3-row"><div className="d3-row-b">{e}</div></div>)}</div>}
        </div>
      )}
      {st.kind === "trail" && (
        <div className="d3-trail" key={step}>
          <div className="d3-tag">{st.tag}</div>
          <div className="d3-trail-title">{st.title}</div>
          <div className="d3-sub">{st.sub}</div>
          <TrailChart st={st} />
        </div>
      )}
      {st.kind === "cards" && (
        <div className="d3-cards" key={step}>
          <div className="d3-tag">{st.tag}</div>
          <div className="d3-big-title">{st.title}</div>
          <div className="d3-grid">{st.cards.map(([ic, t, dd], j) => (
            <div key={j} className="d3-card" style={{ animationDelay: `${j * 110}ms` }}><div className="d3-card-ic">{ic}</div><div className="d3-card-t">{t}</div><div className="d3-card-d">{dd}</div></div>
          ))}</div>
        </div>
      )}
    </div>
  );
}
