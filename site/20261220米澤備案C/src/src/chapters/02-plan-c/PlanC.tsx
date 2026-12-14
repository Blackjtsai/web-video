// ============================================================
// 檔案名稱：PlanC.tsx
// 中文名稱：Plan C章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 與 step kind 渲染）
// 所屬模組：chapters/02-plan-c
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import "./PlanC.css";
import { meta, steps } from "./data";
import { TrailChart } from "../../components/TrailChart";

interface Props { step: number; }

/** Plan C章節：依 step 與步驟 kind（hero / route / list / stat / cards）渲染。 */
export default function PlanC({ step }: Props) {
  const st = steps[step];
  if (!st) return null;
  return (
    <div className="pc-stage">
      {meta.dtag && (
        <div className="pc-header">
          <div className="pc-day-tag">{meta.dtag}</div>
          <div className="pc-day-title">{meta.dtitle}</div>
        </div>
      )}
      {st.kind === "hero" && (
        <div className="pc-hero" key={step}>
          <div className="pc-tag">{st.tag}</div>
          <div className="pc-hero-title">{st.title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="pc-sub">{st.sub}</div>
          <div className="pc-chips">{st.chips.map(c => <span key={c} className="pc-chip">{c}</span>)}</div>
        </div>
      )}
      {st.kind === "route" && (
        <div className="pc-route" key={step}>
          <div className="pc-tag">{st.tag}</div>
          <div className="pc-strip">
            <div className="pc-node"><div className="pc-city">{st.a[0]}</div><div className="pc-time">{st.a[1]}</div></div>
            <div className="pc-mid"><div className="pc-line" /><div className="pc-km">{st.mid}</div></div>
            <div className="pc-node pc-node--r"><div className="pc-city">{st.b[0]}</div><div className="pc-time">{st.b[1]}</div></div>
          </div>
          <div className="pc-note">{st.note}</div>
        </div>
      )}
      {st.kind === "list" && (
        <div className="pc-list" key={step}>
          <div className="pc-tag">{st.tag}</div>
          <div className="pc-big-title">{st.title}</div>
          <div className="pc-rows">{st.items.map(([a, b], j) => (
            <div key={j} className="pc-row" style={{ animationDelay: `${j * 90}ms` }}><div className="pc-row-a">{a}</div><div className="pc-row-b">{b}</div></div>
          ))}</div>
        </div>
      )}
      {st.kind === "stat" && (
        <div className="pc-stat" key={step}>
          <div className="pc-tag">{st.tag}</div>
          <div className="pc-bignum">{st.big}</div>
          <div className="pc-big-title">{st.title}</div>
          <div className="pc-sub">{st.sub}</div>
          {st.extra && <div className="pc-rows">{st.extra.map((e, j) => <div key={j} className="pc-row"><div className="pc-row-b">{e}</div></div>)}</div>}
        </div>
      )}
      {st.kind === "trail" && (
        <div className="pc-trail" key={step}>
          <div className="pc-tag">{st.tag}</div>
          <div className="pc-trail-title">{st.title}</div>
          <div className="pc-sub">{st.sub}</div>
          <TrailChart st={st} />
        </div>
      )}
      {st.kind === "cards" && (
        <div className="pc-cards" key={step}>
          <div className="pc-tag">{st.tag}</div>
          <div className="pc-big-title">{st.title}</div>
          <div className="pc-grid">{st.cards.map(([ic, t, dd], j) => (
            <div key={j} className="pc-card" style={{ animationDelay: `${j * 110}ms` }}><div className="pc-card-ic">{ic}</div><div className="pc-card-t">{t}</div><div className="pc-card-d">{dd}</div></div>
          ))}</div>
        </div>
      )}
    </div>
  );
}
