// ============================================================
// 檔案名稱：TrailChart.tsx
// 中文名稱：雪場特色＋雪道圖
// 功能說明：網頁版與手機版共用，依 trail 步驟資料繪製特色清單、雪道長度長條圖／依纜車分組的雪道標籤、官方雪道圖連結
// 所屬模組：components
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================
import "./TrailChart.css";
import type { Level, Step } from "../registry/trip";

type Trail = Extract<Step, { kind: "trail" }>;

const LV: Record<Level, string> = { b: "初級", m: "中級", a: "上級" };

/** 雪道圖：有長度的雪道畫長條（以最長者為 100%），沒有長度的依分組畫程度標籤。 */
export function TrailChart({ st }: { st: Trail }) {
  const maxLen = Math.max(1, ...st.groups.flatMap(g => g.courses.map(c => c[2] ?? 0)));
  return (
    <div className="tr-root">
      <ul className="tr-feats">{st.features.map(f => <li key={f} className="tr-feat">{f}</li>)}</ul>
      <div className="tr-legend" aria-label="程度圖例">
        {(["b", "m", "a"] as Level[]).map(l => <span key={l} className={`tr-lg tr-lv-${l}`}><i />{LV[l]}</span>)}
      </div>
      {st.groups.map(g => (
        <div key={g.title} className="tr-group">
          <div className="tr-group-title">{g.title}</div>
          {g.courses.some(c => c[2]) ? g.courses.map(([n, lv, len, deg]) => (
            <div key={n} className={`tr-bar-row tr-lv-${lv}`}>
              <span className="tr-bar-name">{n}</span>
              <span className="tr-bar"><i style={{ width: `${((len ?? 0) / maxLen) * 100}%` }} /></span>
              <span className="tr-bar-val">{len?.toLocaleString()} m · {deg}°</span>
            </div>
          )) : (
            <div className="tr-chips">{g.courses.map(([n, lv]) => <span key={n} className={`tr-chip tr-lv-${lv}`}>{n} · {LV[lv]}</span>)}</div>
          )}
        </div>
      ))}
      {st.note && <div className="tr-note">{st.note}</div>}
      {st.links && (
        <div className="tr-links">
          {st.links.map(([l, u]) => <a key={u} className="tr-link" href={u} target="_blank" rel="noopener noreferrer">🗺️ {l}</a>)}
        </div>
      )}
    </div>
  );
}
