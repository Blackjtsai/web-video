// ============================================================
// 檔案名稱：PlanD.tsx
// 中文名稱：Plan D章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 與 step kind 渲染）
// 所屬模組：chapters/02-plan-d
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import "./PlanD.css";
import { meta, steps } from "./data";
import { TrailChart } from "../../components/TrailChart";

interface Props { step: number; }

/** Plan D章節：依 step 與步驟 kind（hero / route / list / stat / cards）渲染。 */
export default function PlanD({ step }: Props) {
  const st = steps[step];
  if (!st) return null;
  return (
    <div className="pd-stage">
      {meta.dtag && (
        <div className="pd-header">
          <div className="pd-day-tag">{meta.dtag}</div>
          <div className="pd-day-title">{meta.dtitle}</div>
        </div>
      )}
      {st.kind === "hero" && (
        <div className="pd-hero" key={step}>
          <div className="pd-tag">{st.tag}</div>
          <div className="pd-hero-title">{st.title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="pd-sub">{st.sub}</div>
          <div className="pd-chips">{st.chips.map(c => <span key={c} className="pd-chip">{c}</span>)}</div>
        </div>
      )}
      {st.kind === "route" && (
        <div className="pd-route" key={step}>
          <div className="pd-tag">{st.tag}</div>
          <div className="pd-strip">
            <div className="pd-node"><div className="pd-city">{st.a[0]}</div><div className="pd-time">{st.a[1]}</div></div>
            <div className="pd-mid"><div className="pd-line" /><div className="pd-km">{st.mid}</div></div>
            <div className="pd-node pd-node--r"><div className="pd-city">{st.b[0]}</div><div className="pd-time">{st.b[1]}</div></div>
          </div>
          <div className="pd-note">{st.note}</div>
        </div>
      )}
      {st.kind === "list" && (
        <div className="pd-list" key={step}>
          <div className="pd-tag">{st.tag}</div>
          <div className="pd-big-title">{st.title}</div>
          <div className="pd-rows">{st.items.map(([a, b], j) => (
            <div key={j} className="pd-row" style={{ animationDelay: `${j * 90}ms` }}><div className="pd-row-a">{a}</div><div className="pd-row-b">{b}</div></div>
          ))}</div>
        </div>
      )}
      {st.kind === "stat" && (
        <div className="pd-stat" key={step}>
          <div className="pd-tag">{st.tag}</div>
          <div className="pd-bignum">{st.big}</div>
          <div className="pd-big-title">{st.title}</div>
          <div className="pd-sub">{st.sub}</div>
          {st.extra && <div className="pd-rows">{st.extra.map((e, j) => <div key={j} className="pd-row"><div className="pd-row-b">{e}</div></div>)}</div>}
        </div>
      )}
      {st.kind === "trail" && (
        <div className="pd-trail" key={step}>
          <div className="pd-tag">{st.tag}</div>
          <div className="pd-trail-title">{st.title}</div>
          <div className="pd-sub">{st.sub}</div>
          <TrailChart st={st} />
        </div>
      )}
      {st.kind === "cards" && (
        <div className="pd-cards" key={step}>
          <div className="pd-tag">{st.tag}</div>
          <div className="pd-big-title">{st.title}</div>
          <div className="pd-grid">{st.cards.map(([ic, t, dd], j) => (
            <div key={j} className="pd-card" style={{ animationDelay: `${j * 110}ms` }}><div className="pd-card-ic">{ic}</div><div className="pd-card-t">{t}</div><div className="pd-card-d">{dd}</div></div>
          ))}</div>
        </div>
      )}
    </div>
  );
}
