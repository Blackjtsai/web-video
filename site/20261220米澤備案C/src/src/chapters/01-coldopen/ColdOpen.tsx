// ============================================================
// 檔案名稱：ColdOpen.tsx
// 中文名稱：開場章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 與 step kind 渲染）
// 所屬模組：chapters/01-coldopen
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import "./ColdOpen.css";
import { meta, steps } from "./data";
import { TrailChart } from "../../components/TrailChart";

interface Props { step: number; }

/** 開場章節：依 step 與步驟 kind（hero / route / list / stat / cards）渲染。 */
export default function ColdOpen({ step }: Props) {
  const st = steps[step];
  if (!st) return null;
  return (
    <div className="co-stage">
      {meta.dtag && (
        <div className="co-header">
          <div className="co-day-tag">{meta.dtag}</div>
          <div className="co-day-title">{meta.dtitle}</div>
        </div>
      )}
      {st.kind === "hero" && (
        <div className="co-hero" key={step}>
          <div className="co-tag">{st.tag}</div>
          <div className="co-hero-title">{st.title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="co-sub">{st.sub}</div>
          <div className="co-chips">{st.chips.map(c => <span key={c} className="co-chip">{c}</span>)}</div>
        </div>
      )}
      {st.kind === "route" && (
        <div className="co-route" key={step}>
          <div className="co-tag">{st.tag}</div>
          <div className="co-strip">
            <div className="co-node"><div className="co-city">{st.a[0]}</div><div className="co-time">{st.a[1]}</div></div>
            <div className="co-mid"><div className="co-line" /><div className="co-km">{st.mid}</div></div>
            <div className="co-node co-node--r"><div className="co-city">{st.b[0]}</div><div className="co-time">{st.b[1]}</div></div>
          </div>
          <div className="co-note">{st.note}</div>
        </div>
      )}
      {st.kind === "list" && (
        <div className="co-list" key={step}>
          <div className="co-tag">{st.tag}</div>
          <div className="co-big-title">{st.title}</div>
          <div className="co-rows">{st.items.map(([a, b], j) => (
            <div key={j} className="co-row" style={{ animationDelay: `${j * 90}ms` }}><div className="co-row-a">{a}</div><div className="co-row-b">{b}</div></div>
          ))}</div>
        </div>
      )}
      {st.kind === "stat" && (
        <div className="co-stat" key={step}>
          <div className="co-tag">{st.tag}</div>
          <div className="co-bignum">{st.big}</div>
          <div className="co-big-title">{st.title}</div>
          <div className="co-sub">{st.sub}</div>
          {st.extra && <div className="co-rows">{st.extra.map((e, j) => <div key={j} className="co-row"><div className="co-row-b">{e}</div></div>)}</div>}
        </div>
      )}
      {st.kind === "trail" && (
        <div className="co-trail" key={step}>
          <div className="co-tag">{st.tag}</div>
          <div className="co-trail-title">{st.title}</div>
          <div className="co-sub">{st.sub}</div>
          <TrailChart st={st} />
        </div>
      )}
      {st.kind === "cards" && (
        <div className="co-cards" key={step}>
          <div className="co-tag">{st.tag}</div>
          <div className="co-big-title">{st.title}</div>
          <div className="co-grid">{st.cards.map(([ic, t, dd], j) => (
            <div key={j} className="co-card" style={{ animationDelay: `${j * 110}ms` }}><div className="co-card-ic">{ic}</div><div className="co-card-t">{t}</div><div className="co-card-d">{dd}</div></div>
          ))}</div>
        </div>
      )}
    </div>
  );
}
