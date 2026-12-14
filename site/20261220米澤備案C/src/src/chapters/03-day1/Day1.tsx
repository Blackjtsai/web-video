// ============================================================
// 檔案名稱：Day1.tsx
// 中文名稱：Day 1章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 與 step kind 渲染）
// 所屬模組：chapters/03-day1
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import "./Day1.css";
import { meta, steps } from "./data";
import { TrailChart } from "../../components/TrailChart";

interface Props { step: number; }

/** Day 1章節：依 step 與步驟 kind（hero / route / list / stat / cards）渲染。 */
export default function Day1({ step }: Props) {
  const st = steps[step];
  if (!st) return null;
  return (
    <div className="d1-stage">
      {meta.dtag && (
        <div className="d1-header">
          <div className="d1-day-tag">{meta.dtag}</div>
          <div className="d1-day-title">{meta.dtitle}</div>
        </div>
      )}
      {st.kind === "hero" && (
        <div className="d1-hero" key={step}>
          <div className="d1-tag">{st.tag}</div>
          <div className="d1-hero-title">{st.title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="d1-sub">{st.sub}</div>
          <div className="d1-chips">{st.chips.map(c => <span key={c} className="d1-chip">{c}</span>)}</div>
        </div>
      )}
      {st.kind === "route" && (
        <div className="d1-route" key={step}>
          <div className="d1-tag">{st.tag}</div>
          <div className="d1-strip">
            <div className="d1-node"><div className="d1-city">{st.a[0]}</div><div className="d1-time">{st.a[1]}</div></div>
            <div className="d1-mid"><div className="d1-line" /><div className="d1-km">{st.mid}</div></div>
            <div className="d1-node d1-node--r"><div className="d1-city">{st.b[0]}</div><div className="d1-time">{st.b[1]}</div></div>
          </div>
          <div className="d1-note">{st.note}</div>
        </div>
      )}
      {st.kind === "list" && (
        <div className="d1-list" key={step}>
          <div className="d1-tag">{st.tag}</div>
          <div className="d1-big-title">{st.title}</div>
          <div className="d1-rows">{st.items.map(([a, b], j) => (
            <div key={j} className="d1-row" style={{ animationDelay: `${j * 90}ms` }}><div className="d1-row-a">{a}</div><div className="d1-row-b">{b}</div></div>
          ))}</div>
        </div>
      )}
      {st.kind === "stat" && (
        <div className="d1-stat" key={step}>
          <div className="d1-tag">{st.tag}</div>
          <div className="d1-bignum">{st.big}</div>
          <div className="d1-big-title">{st.title}</div>
          <div className="d1-sub">{st.sub}</div>
          {st.extra && <div className="d1-rows">{st.extra.map((e, j) => <div key={j} className="d1-row"><div className="d1-row-b">{e}</div></div>)}</div>}
        </div>
      )}
      {st.kind === "trail" && (
        <div className="d1-trail" key={step}>
          <div className="d1-tag">{st.tag}</div>
          <div className="d1-trail-title">{st.title}</div>
          <div className="d1-sub">{st.sub}</div>
          <TrailChart st={st} />
        </div>
      )}
      {st.kind === "cards" && (
        <div className="d1-cards" key={step}>
          <div className="d1-tag">{st.tag}</div>
          <div className="d1-big-title">{st.title}</div>
          <div className="d1-grid">{st.cards.map(([ic, t, dd], j) => (
            <div key={j} className="d1-card" style={{ animationDelay: `${j * 110}ms` }}><div className="d1-card-ic">{ic}</div><div className="d1-card-t">{t}</div><div className="d1-card-d">{dd}</div></div>
          ))}</div>
        </div>
      )}
    </div>
  );
}
