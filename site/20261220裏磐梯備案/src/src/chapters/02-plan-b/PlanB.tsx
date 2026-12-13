// ============================================================
// 檔案名稱：PlanB.tsx
// 中文名稱：備案章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 與 step kind 渲染）
// 所屬模組：chapters/02-plan-b
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import "./PlanB.css";
import { meta, steps } from "./data";
import { TrailChart } from "../../components/TrailChart";

interface Props { step: number; }

/** 備案章節：依 step 與步驟 kind（hero / route / list / stat / cards）渲染。 */
export default function PlanB({ step }: Props) {
  const st = steps[step];
  if (!st) return null;
  return (
    <div className="pb-stage">
      {meta.dtag && (
        <div className="pb-header">
          <div className="pb-day-tag">{meta.dtag}</div>
          <div className="pb-day-title">{meta.dtitle}</div>
        </div>
      )}
      {st.kind === "hero" && (
        <div className="pb-hero" key={step}>
          <div className="pb-tag">{st.tag}</div>
          <div className="pb-hero-title">{st.title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="pb-sub">{st.sub}</div>
          <div className="pb-chips">{st.chips.map(c => <span key={c} className="pb-chip">{c}</span>)}</div>
        </div>
      )}
      {st.kind === "route" && (
        <div className="pb-route" key={step}>
          <div className="pb-tag">{st.tag}</div>
          <div className="pb-strip">
            <div className="pb-node"><div className="pb-city">{st.a[0]}</div><div className="pb-time">{st.a[1]}</div></div>
            <div className="pb-mid"><div className="pb-line" /><div className="pb-km">{st.mid}</div></div>
            <div className="pb-node pb-node--r"><div className="pb-city">{st.b[0]}</div><div className="pb-time">{st.b[1]}</div></div>
          </div>
          <div className="pb-note">{st.note}</div>
        </div>
      )}
      {st.kind === "list" && (
        <div className="pb-list" key={step}>
          <div className="pb-tag">{st.tag}</div>
          <div className="pb-big-title">{st.title}</div>
          <div className="pb-rows">{st.items.map(([a, b], j) => (
            <div key={j} className="pb-row" style={{ animationDelay: `${j * 90}ms` }}><div className="pb-row-a">{a}</div><div className="pb-row-b">{b}</div></div>
          ))}</div>
        </div>
      )}
      {st.kind === "stat" && (
        <div className="pb-stat" key={step}>
          <div className="pb-tag">{st.tag}</div>
          <div className="pb-bignum">{st.big}</div>
          <div className="pb-big-title">{st.title}</div>
          <div className="pb-sub">{st.sub}</div>
          {st.extra && <div className="pb-rows">{st.extra.map((e, j) => <div key={j} className="pb-row"><div className="pb-row-b">{e}</div></div>)}</div>}
        </div>
      )}
      {st.kind === "trail" && (
        <div className="pb-trail" key={step}>
          <div className="pb-tag">{st.tag}</div>
          <div className="pb-trail-title">{st.title}</div>
          <div className="pb-sub">{st.sub}</div>
          <TrailChart st={st} />
        </div>
      )}
      {st.kind === "cards" && (
        <div className="pb-cards" key={step}>
          <div className="pb-tag">{st.tag}</div>
          <div className="pb-big-title">{st.title}</div>
          <div className="pb-grid">{st.cards.map(([ic, t, dd], j) => (
            <div key={j} className="pb-card" style={{ animationDelay: `${j * 110}ms` }}><div className="pb-card-ic">{ic}</div><div className="pb-card-t">{t}</div><div className="pb-card-d">{dd}</div></div>
          ))}</div>
        </div>
      )}
    </div>
  );
}
