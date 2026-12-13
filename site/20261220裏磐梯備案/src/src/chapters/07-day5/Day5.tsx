// ============================================================
// 檔案名稱：Day5.tsx
// 中文名稱：Day 5章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 與 step kind 渲染）
// 所屬模組：chapters/07-day5
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import "./Day5.css";
import { meta, steps } from "./data";
import { TrailChart } from "../../components/TrailChart";

interface Props { step: number; }

/** Day 5章節：依 step 與步驟 kind（hero / route / list / stat / cards）渲染。 */
export default function Day5({ step }: Props) {
  const st = steps[step];
  if (!st) return null;
  return (
    <div className="d5-stage">
      {meta.dtag && (
        <div className="d5-header">
          <div className="d5-day-tag">{meta.dtag}</div>
          <div className="d5-day-title">{meta.dtitle}</div>
        </div>
      )}
      {st.kind === "hero" && (
        <div className="d5-hero" key={step}>
          <div className="d5-tag">{st.tag}</div>
          <div className="d5-hero-title">{st.title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="d5-sub">{st.sub}</div>
          <div className="d5-chips">{st.chips.map(c => <span key={c} className="d5-chip">{c}</span>)}</div>
        </div>
      )}
      {st.kind === "route" && (
        <div className="d5-route" key={step}>
          <div className="d5-tag">{st.tag}</div>
          <div className="d5-strip">
            <div className="d5-node"><div className="d5-city">{st.a[0]}</div><div className="d5-time">{st.a[1]}</div></div>
            <div className="d5-mid"><div className="d5-line" /><div className="d5-km">{st.mid}</div></div>
            <div className="d5-node d5-node--r"><div className="d5-city">{st.b[0]}</div><div className="d5-time">{st.b[1]}</div></div>
          </div>
          <div className="d5-note">{st.note}</div>
        </div>
      )}
      {st.kind === "list" && (
        <div className="d5-list" key={step}>
          <div className="d5-tag">{st.tag}</div>
          <div className="d5-big-title">{st.title}</div>
          <div className="d5-rows">{st.items.map(([a, b], j) => (
            <div key={j} className="d5-row" style={{ animationDelay: `${j * 90}ms` }}><div className="d5-row-a">{a}</div><div className="d5-row-b">{b}</div></div>
          ))}</div>
        </div>
      )}
      {st.kind === "stat" && (
        <div className="d5-stat" key={step}>
          <div className="d5-tag">{st.tag}</div>
          <div className="d5-bignum">{st.big}</div>
          <div className="d5-big-title">{st.title}</div>
          <div className="d5-sub">{st.sub}</div>
          {st.extra && <div className="d5-rows">{st.extra.map((e, j) => <div key={j} className="d5-row"><div className="d5-row-b">{e}</div></div>)}</div>}
        </div>
      )}
      {st.kind === "trail" && (
        <div className="d5-trail" key={step}>
          <div className="d5-tag">{st.tag}</div>
          <div className="d5-trail-title">{st.title}</div>
          <div className="d5-sub">{st.sub}</div>
          <TrailChart st={st} />
        </div>
      )}
      {st.kind === "cards" && (
        <div className="d5-cards" key={step}>
          <div className="d5-tag">{st.tag}</div>
          <div className="d5-big-title">{st.title}</div>
          <div className="d5-grid">{st.cards.map(([ic, t, dd], j) => (
            <div key={j} className="d5-card" style={{ animationDelay: `${j * 110}ms` }}><div className="d5-card-ic">{ic}</div><div className="d5-card-t">{t}</div><div className="d5-card-d">{dd}</div></div>
          ))}</div>
        </div>
      )}
    </div>
  );
}
