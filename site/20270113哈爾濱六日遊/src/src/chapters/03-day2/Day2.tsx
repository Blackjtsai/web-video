// ============================================================
// 檔案名稱：Day2.tsx
// 中文名稱：Day 2章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 渲染）
// 所屬模組：chapters/03-day2
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================

import "./Day2.css";
import { meta, steps } from "./data";
import type { Step } from "../../registry/trip";

type Hero = Extract<Step, { kind: "hero" }>;
type Route = Extract<Step, { kind: "route" }>;
type ListS = Extract<Step, { kind: "list" }>;
type CardsS = Extract<Step, { kind: "cards" }>;

const S = steps;

interface Props { step: number; }

/** Day 2章節：依 step 顯示對應步驟（hero / route / list / stat / cards）。 */
export default function Day2({ step }: Props) {
  void meta;
  return (
    <div className="d2-stage">
      <div className="d2-header">
        <div className="d2-day-tag">{meta.dtag}</div>
        <div className="d2-day-title">{meta.dtitle}</div>
      </div>
      {step === 0 && (
        <div className="d2-route">
          <div className="d2-tag">{S[0].tag}</div>
          <div className="d2-strip">
            <div className="d2-node"><div className="d2-city">{(S[0] as Route).a[0]}</div><div className="d2-time">{(S[0] as Route).a[1]}</div></div>
            <div className="d2-mid"><div className="d2-line" /><div className="d2-km">{(S[0] as Route).mid}</div></div>
            <div className="d2-node d2-node--r"><div className="d2-city">{(S[0] as Route).b[0]}</div><div className="d2-time">{(S[0] as Route).b[1]}</div></div>
          </div>
          <div className="d2-note">{(S[0] as Route).note}</div>
        </div>
      )}
      {step === 1 && (
        <div className="d2-cards">
          <div className="d2-tag">{S[1].tag}</div>
          <div className="d2-big-title">{(S[1] as CardsS).title}</div>
          <div className="d2-grid">{(S[1] as CardsS).cards.map(([ic, t, d], j) => (
            <div key={j} className="d2-card" style={{ animationDelay: `${j * 110}ms` }}><div className="d2-card-ic">{ic}</div><div className="d2-card-t">{t}</div><div className="d2-card-d">{d}</div></div>
          ))}</div>
        </div>
      )}
      {step === 2 && (
        <div className="d2-hero">
          <div className="d2-tag">{S[2].tag}</div>
          <div className="d2-hero-title">{(S[2] as Hero).title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="d2-sub">{(S[2] as Hero).sub}</div>
          <div className="d2-chips">{(S[2] as Hero).chips.map(c => <span key={c} className="d2-chip">{c}</span>)}</div>
        </div>
      )}
      {step === 3 && (
        <div className="d2-list">
          <div className="d2-tag">{S[3].tag}</div>
          <div className="d2-big-title">{(S[3] as ListS).title}</div>
          <div className="d2-rows">{(S[3] as ListS).items.map(([a, b], j) => (
            <div key={j} className="d2-row" style={{ animationDelay: `${j * 110}ms` }}><span className="d2-row-a">{a}</span><span className="d2-row-b">{b}</span></div>
          ))}</div>
        </div>
      )}
      {step === 4 && (
        <div className="d2-hero">
          <div className="d2-tag">{S[4].tag}</div>
          <div className="d2-hero-title">{(S[4] as Hero).title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="d2-sub">{(S[4] as Hero).sub}</div>
          <div className="d2-chips">{(S[4] as Hero).chips.map(c => <span key={c} className="d2-chip">{c}</span>)}</div>
        </div>
      )}
    </div>
  );
}
