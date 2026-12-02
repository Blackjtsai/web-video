// ============================================================
// 檔案名稱：Day3.tsx
// 中文名稱：Day 3章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 渲染）
// 所屬模組：chapters/04-day3
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================

import "./Day3.css";
import { meta, steps } from "./data";
import type { Step } from "../../registry/trip";

type Hero = Extract<Step, { kind: "hero" }>;
type Route = Extract<Step, { kind: "route" }>;
type CardsS = Extract<Step, { kind: "cards" }>;

const S = steps;

interface Props { step: number; }

/** Day 3章節：依 step 顯示對應步驟（hero / route / list / stat / cards）。 */
export default function Day3({ step }: Props) {
  void meta;
  return (
    <div className="d3-stage">
      <div className="d3-header">
        <div className="d3-day-tag">{meta.dtag}</div>
        <div className="d3-day-title">{meta.dtitle}</div>
      </div>
      {step === 0 && (
        <div className="d3-route">
          <div className="d3-tag">{S[0].tag}</div>
          <div className="d3-strip">
            <div className="d3-node"><div className="d3-city">{(S[0] as Route).a[0]}</div><div className="d3-time">{(S[0] as Route).a[1]}</div></div>
            <div className="d3-mid"><div className="d3-line" /><div className="d3-km">{(S[0] as Route).mid}</div></div>
            <div className="d3-node d3-node--r"><div className="d3-city">{(S[0] as Route).b[0]}</div><div className="d3-time">{(S[0] as Route).b[1]}</div></div>
          </div>
          <div className="d3-note">{(S[0] as Route).note}</div>
        </div>
      )}
      {step === 1 && (
        <div className="d3-cards">
          <div className="d3-tag">{S[1].tag}</div>
          <div className="d3-big-title">{(S[1] as CardsS).title}</div>
          <div className="d3-grid">{(S[1] as CardsS).cards.map(([ic, t, d], j) => (
            <div key={j} className="d3-card" style={{ animationDelay: `${j * 110}ms` }}><div className="d3-card-ic">{ic}</div><div className="d3-card-t">{t}</div><div className="d3-card-d">{d}</div></div>
          ))}</div>
        </div>
      )}
      {step === 2 && (
        <div className="d3-cards">
          <div className="d3-tag">{S[2].tag}</div>
          <div className="d3-big-title">{(S[2] as CardsS).title}</div>
          <div className="d3-grid">{(S[2] as CardsS).cards.map(([ic, t, d], j) => (
            <div key={j} className="d3-card" style={{ animationDelay: `${j * 110}ms` }}><div className="d3-card-ic">{ic}</div><div className="d3-card-t">{t}</div><div className="d3-card-d">{d}</div></div>
          ))}</div>
        </div>
      )}
      {step === 3 && (
        <div className="d3-hero">
          <div className="d3-tag">{S[3].tag}</div>
          <div className="d3-hero-title">{(S[3] as Hero).title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="d3-sub">{(S[3] as Hero).sub}</div>
          <div className="d3-chips">{(S[3] as Hero).chips.map(c => <span key={c} className="d3-chip">{c}</span>)}</div>
        </div>
      )}
    </div>
  );
}
