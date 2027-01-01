// ============================================================
// 檔案名稱：DayJumpBar.tsx
// 中文名稱：頂端固定日期列
// 功能說明：手機版：日期＋Day，點了捲到當天區塊
// 所屬模組：templates/route-nav
// 建立日期：2027-01-02
// 修改日期：2027-01-02
// 開發者　：Claude
// ============================================================
import "./DayJumpBar.css";

export interface JumpDay { id: string; date: string; label: string }

/** 固定在頂端的日期列；每天的區塊 id 必須是 `mp-s-{id}`。 */
export function DayJumpBar({ days }: { days: JumpDay[] }) {
  return (
    <nav className="mt-jump" aria-label="跳到某一天">
      {days.map(d => (
        <button key={d.id} onClick={() => document.getElementById(`mp-s-${d.id}`)?.scrollIntoView({ behavior: "smooth" })}>
          <b>{d.date}</b><span>{d.label}</span>
        </button>
      ))}
    </nav>
  );
}
