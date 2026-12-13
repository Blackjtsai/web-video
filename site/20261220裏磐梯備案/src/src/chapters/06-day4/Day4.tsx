// ============================================================
// 檔案名稱：Day4.tsx
// 中文名稱：Day 4章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 與 step kind 渲染）
// 所屬模組：chapters/06-day4
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import "./Day4.css";
import { meta, steps } from "./data";
import { TrailChart } from "../../components/TrailChart";

interface Props { step: number; }

/** Day 4章節：依 step 與步驟 kind（hero / route / list / stat / cards）渲染。 */
export default function Day4({ step }: Props) {
  const st = steps[step];
  if (!st) return null;
  return (
    <div className="d4-stage">
      {meta.dtag && (
        <div className="d4-header">
          <div className="d4-day-tag">{meta.dtag}</div>
          <div className="d4-day-title">{meta.dtitle}</div>
        </div>
      )}
      {st.kind === "hero" && (
        <div className="d4-hero" key={step}>
          <div className="d4-tag">{st.tag}</div>
          <div className="d4-hero-title">{st.title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="d4-sub">{st.sub}</div>
          <div className="d4-chips">{st.chips.map(c => <span key={c} className="d4-chip">{c}</span>)}</div>
        </div>
      )}
      {st.kind === "route" && (
        <div className="d4-route" key={step}>
          <div className="d4-tag">{st.tag}</div>
          <div className="d4-strip">
            <div className="d4-node"><div className="d4-city">{st.a[0]}</div><div className="d4-time">{st.a[1]}</div></div>
            <div className="d4-mid"><div className="d4-line" /><div className="d4-km">{st.mid}</div></div>
            <div className="d4-node d4-node--r"><div className="d4-city">{st.b[0]}</div><div className="d4-time">{st.b[1]}</div></div>
          </div>
          <div className="d4-note">{st.note}</div>
        </div>
      )}
      {st.kind === "list" && (
        <div className="d4-list" key={step}>
          <div className="d4-tag">{st.tag}</div>
          <div className="d4-big-title">{st.title}</div>
          <div className="d4-rows">{st.items.map(([a, b], j) => (
            <div key={j} className="d4-row" style={{ animationDelay: `${j * 90}ms` }}><div className="d4-row-a">{a}</div><div className="d4-row-b">{b}</div></div>
          ))}</div>
        </div>
      )}
      {st.kind === "stat" && (
        <div className="d4-stat" key={step}>
          <div className="d4-tag">{st.tag}</div>
          <div className="d4-bignum">{st.big}</div>
          <div className="d4-big-title">{st.title}</div>
          <div className="d4-sub">{st.sub}</div>
          {st.extra && <div className="d4-rows">{st.extra.map((e, j) => <div key={j} className="d4-row"><div className="d4-row-b">{e}</div></div>)}</div>}
        </div>
      )}
      {st.kind === "trail" && (
        <div className="d4-trail" key={step}>
          <div className="d4-tag">{st.tag}</div>
          <div className="d4-trail-title">{st.title}</div>
          <div className="d4-sub">{st.sub}</div>
          <TrailChart st={st} />
        </div>
      )}
      {st.kind === "cards" && (
        <div className="d4-cards" key={step}>
          <div className="d4-tag">{st.tag}</div>
          <div className="d4-big-title">{st.title}</div>
          <div className="d4-grid">{st.cards.map(([ic, t, dd], j) => (
            <div key={j} className="d4-card" style={{ animationDelay: `${j * 110}ms` }}><div className="d4-card-ic">{ic}</div><div className="d4-card-t">{t}</div><div className="d4-card-d">{dd}</div></div>
          ))}</div>
        </div>
      )}
    </div>
  );
}
