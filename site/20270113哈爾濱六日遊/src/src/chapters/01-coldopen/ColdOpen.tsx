// ============================================================
// 檔案名稱：ColdOpen.tsx
// 中文名稱：開場章節
// 功能說明：網頁版本章各步驟畫面（依 data.ts 渲染）
// 所屬模組：chapters/01-coldopen
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================

import "./ColdOpen.css";
import { meta, steps } from "./data";
import type { Step } from "../../registry/trip";

type Hero = Extract<Step, { kind: "hero" }>;
type Route = Extract<Step, { kind: "route" }>;
type ListS = Extract<Step, { kind: "list" }>;
type Stat = Extract<Step, { kind: "stat" }>;

const S = steps;

interface Props { step: number; }

/** 開場章節：依 step 顯示對應步驟（hero / route / list / stat / cards）。 */
export default function ColdOpen({ step }: Props) {
  void meta;
  return (
    <div className="co-stage">
      {step === 0 && <img className="co-bg" src={`${import.meta.env.BASE_URL}images/hero.jpg`} alt="" aria-hidden />}
      {step === 0 && (
        <div className="co-hero co-hero--poster">
          <img className="co-poster" src={`${import.meta.env.BASE_URL}images/hero.jpg`} alt="哈爾濱冰雪探索之旅" />
          <div className="co-hero-text">
          <div className="co-tag">{S[0].tag}</div>
          <div className="co-hero-title">{(S[0] as Hero).title.map((t, j) => <span key={j}>{t}<br /></span>)}</div>
          <div className="co-sub">{(S[0] as Hero).sub}</div>
          <div className="co-chips">{(S[0] as Hero).chips.map(c => <span key={c} className="co-chip">{c}</span>)}</div>
          </div>
        </div>
      )}
      {step === 1 && (
        <div className="co-route">
          <div className="co-tag">{S[1].tag}</div>
          <div className="co-strip">
            <div className="co-node"><div className="co-city">{(S[1] as Route).a[0]}</div><div className="co-time">{(S[1] as Route).a[1]}</div></div>
            <div className="co-mid"><div className="co-line" /><div className="co-km">{(S[1] as Route).mid}</div></div>
            <div className="co-node co-node--r"><div className="co-city">{(S[1] as Route).b[0]}</div><div className="co-time">{(S[1] as Route).b[1]}</div></div>
          </div>
          <div className="co-note">{(S[1] as Route).note}</div>
        </div>
      )}
      {step === 2 && <img className="co-bg" src={`${import.meta.env.BASE_URL}images/map.jpg`} alt="" aria-hidden />}
      {step === 2 && (
        <div className="co-list co-hero--poster">
          <img className="co-poster" src={`${import.meta.env.BASE_URL}images/map.jpg`} alt="旅遊地圖" />
          <div className="co-hero-text">
            <div className="co-tag">{S[2].tag}</div>
            <div className="co-big-title">{(S[2] as ListS).title}</div>
            <div className="co-rows">{(S[2] as ListS).items.map(([a, b], j) => (
              <div key={j} className="co-row" style={{ animationDelay: `${j * 110}ms` }}><span className="co-row-a">{a}</span><span className="co-row-b">{b}</span></div>
            ))}</div>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="co-stat">
          <div className="co-tag">{S[3].tag}</div>
          <div className="co-bignum">{(S[3] as Stat).big}</div>
          <div className="co-big-title">{(S[3] as Stat).title}</div>
          <div className="co-sub">{(S[3] as Stat).sub}</div>
          {(S[3] as Stat).extra && <div className="co-rows">{(S[3] as Stat).extra!.map((e, j) => <div key={j} className="co-row"><span className="co-row-b">{e}</span></div>)}</div>}
        </div>
      )}
    </div>
  );
}
