// ============================================================
// 檔案名稱：Lightbox.tsx
// 中文名稱：照片燈箱
// 功能說明：全螢幕看照片，portal 到 body
// 所屬模組：components
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================

import { useEffect } from "react";
import { createPortal } from "react-dom";
import "./Lightbox.css";

/** 全螢幕照片；點任意處或按 Esc 關閉。data-no-advance 避免冒泡推進簡報。 */
export function Lightbox({ src, onClose }: { src: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return createPortal(
    <div className="lb" data-no-advance role="dialog" onClick={e => { e.stopPropagation(); onClose(); }}>
      <img src={src} alt="" />
      <button className="lb-close" aria-label="關閉">✕</button>
    </div>,
    document.body,
  );
}
