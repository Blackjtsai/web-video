// ============================================================
// 檔案名稱：MustKnow.tsx
// 中文名稱：出發前必知章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 渲染）
// 所屬模組：chapters/08-must-know
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================

import "./MustKnow.css";
import { meta, steps } from "./data";
import type { Step } from "../../registry/trip";

type Stat = Extract<Step, { kind: "stat" }>;
type CardsS = Extract<Step, { kind: "cards" }>;

const S = steps;

interface Props { step: number; }

/** 出發前必知章節：依 step 顯示對應步驟（hero / route / list / stat / cards）。 */
export default function MustKnow({ step }: Props) {
  void meta;
  return (
    <div className="mk-stage">
      {step === 0 && (
        <div className="mk-stat">
          <div className="mk-tag">{S[0].tag}</div>
          <div className="mk-bignum">{(S[0] as Stat).big}</div>
          <div className="mk-big-title">{(S[0] as Stat).title}</div>
          <div className="mk-sub">{(S[0] as Stat).sub}</div>
          {(S[0] as Stat).extra && <div className="mk-rows">{(S[0] as Stat).extra!.map((e, j) => <div key={j} className="mk-row"><span className="mk-row-b">{e}</span></div>)}</div>}
        </div>
      )}
      {step === 1 && (
        <div className="mk-stat">
          <div className="mk-tag">{S[1].tag}</div>
          <div className="mk-bignum">{(S[1] as Stat).big}</div>
          <div className="mk-big-title">{(S[1] as Stat).title}</div>
          <div className="mk-sub">{(S[1] as Stat).sub}</div>
          {(S[1] as Stat).extra && <div className="mk-rows">{(S[1] as Stat).extra!.map((e, j) => <div key={j} className="mk-row"><span className="mk-row-b">{e}</span></div>)}</div>}
        </div>
      )}
      {step === 2 && (
        <div className="mk-cards">
          <div className="mk-tag">{S[2].tag}</div>
          <div className="mk-big-title">{(S[2] as CardsS).title}</div>
          <div className="mk-grid">{(S[2] as CardsS).cards.map(([ic, t, d], j) => (
            <div key={j} className="mk-card" style={{ animationDelay: `${j * 110}ms` }}><div className="mk-card-ic">{ic}</div><div className="mk-card-t">{t}</div><div className="mk-card-d">{d}</div></div>
          ))}</div>
        </div>
      )}
      {step === 3 && (
        <div className="mk-cards">
          <div className="mk-tag">{S[3].tag}</div>
          <div className="mk-big-title">{(S[3] as CardsS).title}</div>
          <div className="mk-grid">{(S[3] as CardsS).cards.map(([ic, t, d], j) => (
            <div key={j} className="mk-card" style={{ animationDelay: `${j * 110}ms` }}><div className="mk-card-ic">{ic}</div><div className="mk-card-t">{t}</div><div className="mk-card-d">{d}</div></div>
          ))}</div>
        </div>
      )}
      {step === 4 && (
        <div className="mk-cards">
          <div className="mk-tag">{S[4].tag}</div>
          <div className="mk-big-title">{(S[4] as CardsS).title}</div>
          <div className="mk-grid">{(S[4] as CardsS).cards.map(([ic, t, d], j) => (
            <div key={j} className="mk-card" style={{ animationDelay: `${j * 110}ms` }}><div className="mk-card-ic">{ic}</div><div className="mk-card-t">{t}</div><div className="mk-card-d">{d}</div></div>
          ))}</div>
        </div>
      )}
    </div>
  );
}
