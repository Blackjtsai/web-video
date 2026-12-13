// ============================================================
// 檔案名稱：Day2.tsx
// 中文名稱：Day 2章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 與 step kind 渲染）
// 所屬模組：chapters/04-day2
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import "./Day2.css";
import { meta, steps } from "./data";
import { TrailChart } from "../../components/TrailChart";

interface Props { step: number; }

/** Day 2章節：依 step 與步驟 kind（hero / route / list / stat / cards）渲染。 */
export default function Day2({ step }: Props) {
  const st = steps[step];
  if (!st) return null;
  return (
    <div className="d2-stage">
      {meta.dtag && (
        <div className="d2-header">
          <div className="d2-day-tag">{meta.dtag}</div>
          <div className="d2-day-title">{meta.dtitle}</div>
        </div>
      )}
      {st.kind === "hero" && (
        <div className="d2-hero" key={step}>
          <div className="d2-tag">{st.tag}</div>
          <div className="d2-hero-title">{st.title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="d2-sub">{st.sub}</div>
          <div className="d2-chips">{st.chips.map(c => <span key={c} className="d2-chip">{c}</span>)}</div>
        </div>
      )}
      {st.kind === "route" && (
        <div className="d2-route" key={step}>
          <div className="d2-tag">{st.tag}</div>
          <div className="d2-strip">
            <div className="d2-node"><div className="d2-city">{st.a[0]}</div><div className="d2-time">{st.a[1]}</div></div>
            <div className="d2-mid"><div className="d2-line" /><div className="d2-km">{st.mid}</div></div>
            <div className="d2-node d2-node--r"><div className="d2-city">{st.b[0]}</div><div className="d2-time">{st.b[1]}</div></div>
          </div>
          <div className="d2-note">{st.note}</div>
        </div>
      )}
      {st.kind === "list" && (
        <div className="d2-list" key={step}>
          <div className="d2-tag">{st.tag}</div>
          <div className="d2-big-title">{st.title}</div>
          <div className="d2-rows">{st.items.map(([a, b], j) => (
            <div key={j} className="d2-row" style={{ animationDelay: `${j * 90}ms` }}><div className="d2-row-a">{a}</div><div className="d2-row-b">{b}</div></div>
          ))}</div>
        </div>
      )}
      {st.kind === "stat" && (
        <div className="d2-stat" key={step}>
          <div className="d2-tag">{st.tag}</div>
          <div className="d2-bignum">{st.big}</div>
          <div className="d2-big-title">{st.title}</div>
          <div className="d2-sub">{st.sub}</div>
          {st.extra && <div className="d2-rows">{st.extra.map((e, j) => <div key={j} className="d2-row"><div className="d2-row-b">{e}</div></div>)}</div>}
        </div>
      )}
      {st.kind === "trail" && (
        <div className="d2-trail" key={step}>
          <div className="d2-tag">{st.tag}</div>
          <div className="d2-trail-title">{st.title}</div>
          <div className="d2-sub">{st.sub}</div>
          <TrailChart st={st} />
        </div>
      )}
      {st.kind === "cards" && (
        <div className="d2-cards" key={step}>
          <div className="d2-tag">{st.tag}</div>
          <div className="d2-big-title">{st.title}</div>
          <div className="d2-grid">{st.cards.map(([ic, t, dd], j) => (
            <div key={j} className="d2-card" style={{ animationDelay: `${j * 110}ms` }}><div className="d2-card-ic">{ic}</div><div className="d2-card-t">{t}</div><div className="d2-card-d">{dd}</div></div>
          ))}</div>
        </div>
      )}
    </div>
  );
}
