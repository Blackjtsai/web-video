// ============================================================
// 檔案名稱：Day1.tsx
// 中文名稱：Day 1章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 渲染）
// 所屬模組：chapters/02-day1
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================

import "./Day1.css";
import { meta, steps } from "./data";
import type { Step } from "../../registry/trip";

type Hero = Extract<Step, { kind: "hero" }>;
type Route = Extract<Step, { kind: "route" }>;
type CardsS = Extract<Step, { kind: "cards" }>;

const S = steps;

interface Props { step: number; }

/** Day 1章節：依 step 顯示對應步驟（hero / route / list / stat / cards）。 */
export default function Day1({ step }: Props) {
  void meta;
  return (
    <div className="d1-stage">
      <div className="d1-header">
        <div className="d1-day-tag">{meta.dtag}</div>
        <div className="d1-day-title">{meta.dtitle}</div>
      </div>
      {step === 0 && (
        <div className="d1-hero">
          <div className="d1-tag">{S[0].tag}</div>
          <div className="d1-hero-title">{(S[0] as Hero).title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="d1-sub">{(S[0] as Hero).sub}</div>
          <div className="d1-chips">{(S[0] as Hero).chips.map(c => <span key={c} className="d1-chip">{c}</span>)}</div>
        </div>
      )}
      {step === 1 && (
        <div className="d1-route">
          <div className="d1-tag">{S[1].tag}</div>
          <div className="d1-strip">
            <div className="d1-node"><div className="d1-city">{(S[1] as Route).a[0]}</div><div className="d1-time">{(S[1] as Route).a[1]}</div></div>
            <div className="d1-mid"><div className="d1-line" /><div className="d1-km">{(S[1] as Route).mid}</div></div>
            <div className="d1-node d1-node--r"><div className="d1-city">{(S[1] as Route).b[0]}</div><div className="d1-time">{(S[1] as Route).b[1]}</div></div>
          </div>
          <div className="d1-note">{(S[1] as Route).note}</div>
        </div>
      )}
      {step === 2 && (
        <div className="d1-route">
          <div className="d1-tag">{S[2].tag}</div>
          <div className="d1-strip">
            <div className="d1-node"><div className="d1-city">{(S[2] as Route).a[0]}</div><div className="d1-time">{(S[2] as Route).a[1]}</div></div>
            <div className="d1-mid"><div className="d1-line" /><div className="d1-km">{(S[2] as Route).mid}</div></div>
            <div className="d1-node d1-node--r"><div className="d1-city">{(S[2] as Route).b[0]}</div><div className="d1-time">{(S[2] as Route).b[1]}</div></div>
          </div>
          <div className="d1-note">{(S[2] as Route).note}</div>
        </div>
      )}
      {step === 3 && (
        <div className="d1-route">
          <div className="d1-tag">{S[3].tag}</div>
          <div className="d1-strip">
            <div className="d1-node"><div className="d1-city">{(S[3] as Route).a[0]}</div><div className="d1-time">{(S[3] as Route).a[1]}</div></div>
            <div className="d1-mid"><div className="d1-line" /><div className="d1-km">{(S[3] as Route).mid}</div></div>
            <div className="d1-node d1-node--r"><div className="d1-city">{(S[3] as Route).b[0]}</div><div className="d1-time">{(S[3] as Route).b[1]}</div></div>
          </div>
          <div className="d1-note">{(S[3] as Route).note}</div>
        </div>
      )}
      {step === 4 && (
        <div className="d1-cards">
          <div className="d1-tag">{S[4].tag}</div>
          <div className="d1-big-title">{(S[4] as CardsS).title}</div>
          <div className="d1-grid">{(S[4] as CardsS).cards.map(([ic, t, d], j) => (
            <div key={j} className="d1-card" style={{ animationDelay: `${j * 110}ms` }}><div className="d1-card-ic">{ic}</div><div className="d1-card-t">{t}</div><div className="d1-card-d">{d}</div></div>
          ))}</div>
        </div>
      )}
    </div>
  );
}
