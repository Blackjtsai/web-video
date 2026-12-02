// ============================================================
// 檔案名稱：Day6.tsx
// 中文名稱：Day 6章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 渲染）
// 所屬模組：chapters/07-day6
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================

import "./Day6.css";
import { meta, steps } from "./data";
import type { Step } from "../../registry/trip";

type Hero = Extract<Step, { kind: "hero" }>;
type Route = Extract<Step, { kind: "route" }>;
type ListS = Extract<Step, { kind: "list" }>;

const S = steps;

interface Props { step: number; }

/** Day 6章節：依 step 顯示對應步驟（hero / route / list / stat / cards）。 */
export default function Day6({ step }: Props) {
  void meta;
  return (
    <div className="d6-stage">
      <div className="d6-header">
        <div className="d6-day-tag">{meta.dtag}</div>
        <div className="d6-day-title">{meta.dtitle}</div>
      </div>
      {step === 0 && (
        <div className="d6-list">
          <div className="d6-tag">{S[0].tag}</div>
          <div className="d6-big-title">{(S[0] as ListS).title}</div>
          <div className="d6-rows">{(S[0] as ListS).items.map(([a, b], j) => (
            <div key={j} className="d6-row" style={{ animationDelay: `${j * 110}ms` }}><span className="d6-row-a">{a}</span><span className="d6-row-b">{b}</span></div>
          ))}</div>
        </div>
      )}
      {step === 1 && (
        <div className="d6-route">
          <div className="d6-tag">{S[1].tag}</div>
          <div className="d6-strip">
            <div className="d6-node"><div className="d6-city">{(S[1] as Route).a[0]}</div><div className="d6-time">{(S[1] as Route).a[1]}</div></div>
            <div className="d6-mid"><div className="d6-line" /><div className="d6-km">{(S[1] as Route).mid}</div></div>
            <div className="d6-node d6-node--r"><div className="d6-city">{(S[1] as Route).b[0]}</div><div className="d6-time">{(S[1] as Route).b[1]}</div></div>
          </div>
          <div className="d6-note">{(S[1] as Route).note}</div>
        </div>
      )}
      {step === 2 && (
        <div className="d6-hero">
          <div className="d6-tag">{S[2].tag}</div>
          <div className="d6-hero-title">{(S[2] as Hero).title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="d6-sub">{(S[2] as Hero).sub}</div>
          <div className="d6-chips">{(S[2] as Hero).chips.map(c => <span key={c} className="d6-chip">{c}</span>)}</div>
        </div>
      )}
    </div>
  );
}
