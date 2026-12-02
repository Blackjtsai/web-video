// ============================================================
// 檔案名稱：Day5.tsx
// 中文名稱：Day 5章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 渲染）
// 所屬模組：chapters/06-day5
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================

import "./Day5.css";
import { meta, steps } from "./data";
import type { Step } from "../../registry/trip";

type Hero = Extract<Step, { kind: "hero" }>;
type Route = Extract<Step, { kind: "route" }>;
type CardsS = Extract<Step, { kind: "cards" }>;

const S = steps;

interface Props { step: number; }

/** Day 5章節：依 step 顯示對應步驟（hero / route / list / stat / cards）。 */
export default function Day5({ step }: Props) {
  void meta;
  return (
    <div className="d5-stage">
      <div className="d5-header">
        <div className="d5-day-tag">{meta.dtag}</div>
        <div className="d5-day-title">{meta.dtitle}</div>
      </div>
      {step === 0 && (
        <div className="d5-cards">
          <div className="d5-tag">{S[0].tag}</div>
          <div className="d5-big-title">{(S[0] as CardsS).title}</div>
          <div className="d5-grid">{(S[0] as CardsS).cards.map(([ic, t, d], j) => (
            <div key={j} className="d5-card" style={{ animationDelay: `${j * 110}ms` }}><div className="d5-card-ic">{ic}</div><div className="d5-card-t">{t}</div><div className="d5-card-d">{d}</div></div>
          ))}</div>
        </div>
      )}
      {step === 1 && (
        <div className="d5-route">
          <div className="d5-tag">{S[1].tag}</div>
          <div className="d5-strip">
            <div className="d5-node"><div className="d5-city">{(S[1] as Route).a[0]}</div><div className="d5-time">{(S[1] as Route).a[1]}</div></div>
            <div className="d5-mid"><div className="d5-line" /><div className="d5-km">{(S[1] as Route).mid}</div></div>
            <div className="d5-node d5-node--r"><div className="d5-city">{(S[1] as Route).b[0]}</div><div className="d5-time">{(S[1] as Route).b[1]}</div></div>
          </div>
          <div className="d5-note">{(S[1] as Route).note}</div>
        </div>
      )}
      {step === 2 && (
        <div className="d5-route">
          <div className="d5-tag">{S[2].tag}</div>
          <div className="d5-strip">
            <div className="d5-node"><div className="d5-city">{(S[2] as Route).a[0]}</div><div className="d5-time">{(S[2] as Route).a[1]}</div></div>
            <div className="d5-mid"><div className="d5-line" /><div className="d5-km">{(S[2] as Route).mid}</div></div>
            <div className="d5-node d5-node--r"><div className="d5-city">{(S[2] as Route).b[0]}</div><div className="d5-time">{(S[2] as Route).b[1]}</div></div>
          </div>
          <div className="d5-note">{(S[2] as Route).note}</div>
        </div>
      )}
      {step === 3 && (
        <div className="d5-hero">
          <div className="d5-tag">{S[3].tag}</div>
          <div className="d5-hero-title">{(S[3] as Hero).title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="d5-sub">{(S[3] as Hero).sub}</div>
          <div className="d5-chips">{(S[3] as Hero).chips.map(c => <span key={c} className="d5-chip">{c}</span>)}</div>
        </div>
      )}
    </div>
  );
}
