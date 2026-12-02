// ============================================================
// 檔案名稱：Day4.tsx
// 中文名稱：Day 4章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 渲染）
// 所屬模組：chapters/05-day4
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================

import "./Day4.css";
import { meta, steps } from "./data";
import type { Step } from "../../registry/trip";

type Hero = Extract<Step, { kind: "hero" }>;
type Route = Extract<Step, { kind: "route" }>;
type ListS = Extract<Step, { kind: "list" }>;
type Stat = Extract<Step, { kind: "stat" }>;

const S = steps;

interface Props { step: number; }

/** Day 4章節：依 step 顯示對應步驟（hero / route / list / stat / cards）。 */
export default function Day4({ step }: Props) {
  void meta;
  return (
    <div className="d4-stage">
      <div className="d4-header">
        <div className="d4-day-tag">{meta.dtag}</div>
        <div className="d4-day-title">{meta.dtitle}</div>
      </div>
      {step === 0 && (
        <div className="d4-stat">
          <div className="d4-tag">{S[0].tag}</div>
          <div className="d4-bignum">{(S[0] as Stat).big}</div>
          <div className="d4-big-title">{(S[0] as Stat).title}</div>
          <div className="d4-sub">{(S[0] as Stat).sub}</div>
          {(S[0] as Stat).extra && <div className="d4-rows">{(S[0] as Stat).extra!.map((e, j) => <div key={j} className="d4-row"><span className="d4-row-b">{e}</span></div>)}</div>}
        </div>
      )}
      {step === 1 && (
        <div className="d4-route">
          <div className="d4-tag">{S[1].tag}</div>
          <div className="d4-strip">
            <div className="d4-node"><div className="d4-city">{(S[1] as Route).a[0]}</div><div className="d4-time">{(S[1] as Route).a[1]}</div></div>
            <div className="d4-mid"><div className="d4-line" /><div className="d4-km">{(S[1] as Route).mid}</div></div>
            <div className="d4-node d4-node--r"><div className="d4-city">{(S[1] as Route).b[0]}</div><div className="d4-time">{(S[1] as Route).b[1]}</div></div>
          </div>
          <div className="d4-note">{(S[1] as Route).note}</div>
        </div>
      )}
      {step === 2 && (
        <div className="d4-route">
          <div className="d4-tag">{S[2].tag}</div>
          <div className="d4-strip">
            <div className="d4-node"><div className="d4-city">{(S[2] as Route).a[0]}</div><div className="d4-time">{(S[2] as Route).a[1]}</div></div>
            <div className="d4-mid"><div className="d4-line" /><div className="d4-km">{(S[2] as Route).mid}</div></div>
            <div className="d4-node d4-node--r"><div className="d4-city">{(S[2] as Route).b[0]}</div><div className="d4-time">{(S[2] as Route).b[1]}</div></div>
          </div>
          <div className="d4-note">{(S[2] as Route).note}</div>
        </div>
      )}
      {step === 3 && (
        <div className="d4-list">
          <div className="d4-tag">{S[3].tag}</div>
          <div className="d4-big-title">{(S[3] as ListS).title}</div>
          <div className="d4-rows">{(S[3] as ListS).items.map(([a, b], j) => (
            <div key={j} className="d4-row" style={{ animationDelay: `${j * 110}ms` }}><span className="d4-row-a">{a}</span><span className="d4-row-b">{b}</span></div>
          ))}</div>
        </div>
      )}
      {step === 4 && (
        <div className="d4-hero">
          <div className="d4-tag">{S[4].tag}</div>
          <div className="d4-hero-title">{(S[4] as Hero).title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="d4-sub">{(S[4] as Hero).sub}</div>
          <div className="d4-chips">{(S[4] as Hero).chips.map(c => <span key={c} className="d4-chip">{c}</span>)}</div>
        </div>
      )}
    </div>
  );
}
