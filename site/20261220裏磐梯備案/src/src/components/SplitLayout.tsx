// ============================================================
// 檔案名稱：SplitLayout.tsx
// 中文名稱：左右分割版面
// 功能說明：左半實景圖、右半章節內容；圖片可依步驟切換
// 所屬模組：components
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================
import type { ReactNode } from "react";
import "../styles/split.css";

interface Props {
  imageSrc: string;
  credit?: string;
  poster?: boolean;   // 直式海報：contain 不裁切並墊模糊背景
  children: ReactNode;
}

/** 左半顯示 imageSrc（右下角附授權標示 credit），右半放章節內容。 */
export function SplitLayout({ imageSrc, credit, poster, children }: Props) {
  return (
    <div className="split-layout">
      <div className="split-left">
        {poster && <img key={`bg-${imageSrc}`} className="split-img split-img--bg" src={imageSrc} alt="" aria-hidden />}
        <img key={imageSrc} className={`split-img${poster ? " split-img--poster" : ""}`} src={imageSrc} alt="" />
        {credit && <div className="split-credit">{credit}</div>}
      </div>
      <div className="split-right">{children}</div>
    </div>
  );
}
