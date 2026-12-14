// ============================================================
// 檔案名稱：MustKnow.tsx
// 中文名稱：出發前必知章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 與 step kind 渲染）
// 所屬模組：chapters/08-must-know
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import "./MustKnow.css";
import { meta, steps } from "./data";
import { TrailChart } from "../../components/TrailChart";

interface Props { step: number; }

/** 出發前必知章節：依 step 與步驟 kind（hero / route / list / stat / cards）渲染。 */
export default function MustKnow({ step }: Props) {
  const st = steps[step];
  if (!st) return null;
  return (
    <div className="mk-stage">
      {meta.dtag && (
        <div className="mk-header">
          <div className="mk-day-tag">{meta.dtag}</div>
          <div className="mk-day-title">{meta.dtitle}</div>
        </div>
      )}
      {st.kind === "hero" && (
        <div className="mk-hero" key={step}>
          <div className="mk-tag">{st.tag}</div>
          <div className="mk-hero-title">{st.title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="mk-sub">{st.sub}</div>
          <div className="mk-chips">{st.chips.map(c => <span key={c} className="mk-chip">{c}</span>)}</div>
        </div>
      )}
      {st.kind === "route" && (
        <div className="mk-route" key={step}>
          <div className="mk-tag">{st.tag}</div>
          <div className="mk-strip">
            <div className="mk-node"><div className="mk-city">{st.a[0]}</div><div className="mk-time">{st.a[1]}</div></div>
            <div className="mk-mid"><div className="mk-line" /><div className="mk-km">{st.mid}</div></div>
            <div className="mk-node mk-node--r"><div className="mk-city">{st.b[0]}</div><div className="mk-time">{st.b[1]}</div></div>
          </div>
          <div className="mk-note">{st.note}</div>
        </div>
      )}
      {st.kind === "list" && (
        <div className="mk-list" key={step}>
          <div className="mk-tag">{st.tag}</div>
          <div className="mk-big-title">{st.title}</div>
          <div className="mk-rows">{st.items.map(([a, b], j) => (
            <div key={j} className="mk-row" style={{ animationDelay: `${j * 90}ms` }}><div className="mk-row-a">{a}</div><div className="mk-row-b">{b}</div></div>
          ))}</div>
        </div>
      )}
      {st.kind === "stat" && (
        <div className="mk-stat" key={step}>
          <div className="mk-tag">{st.tag}</div>
          <div className="mk-bignum">{st.big}</div>
          <div className="mk-big-title">{st.title}</div>
          <div className="mk-sub">{st.sub}</div>
          {st.extra && <div className="mk-rows">{st.extra.map((e, j) => <div key={j} className="mk-row"><div className="mk-row-b">{e}</div></div>)}</div>}
        </div>
      )}
      {st.kind === "trail" && (
        <div className="mk-trail" key={step}>
          <div className="mk-tag">{st.tag}</div>
          <div className="mk-trail-title">{st.title}</div>
          <div className="mk-sub">{st.sub}</div>
          <TrailChart st={st} />
        </div>
      )}
      {st.kind === "cards" && (
        <div className="mk-cards" key={step}>
          <div className="mk-tag">{st.tag}</div>
          <div className="mk-big-title">{st.title}</div>
          <div className="mk-grid">{st.cards.map(([ic, t, dd], j) => (
            <div key={j} className="mk-card" style={{ animationDelay: `${j * 110}ms` }}><div className="mk-card-ic">{ic}</div><div className="mk-card-t">{t}</div><div className="mk-card-d">{dd}</div></div>
          ))}</div>
        </div>
      )}
    </div>
  );
}
