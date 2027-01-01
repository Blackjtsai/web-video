// ============================================================
// 檔案名稱：data.ts
// 中文名稱：開場資料
// 功能說明：本章步驟資料（網頁版、手機版、結尾頁共用）
// 所屬模組：chapters/01-coldopen
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================
import type { ChapterMeta, Step } from "../../registry/trip";

export const meta: ChapterMeta = {
  "dtag": "2025.12.06 — 12.11",
  "dtitle": "北海道滑雪回憶錄",
  "route": [],
  "hotel": null
};

export const steps: Step[] = [
  {
    "time": "",
    "tag": "回憶",
    "title": "北海道六天五夜",
    "note": "Eason & Nick 的雪地自駕滑雪之旅",
    "photos": [
      "cover"
    ],
    "narration": "二零二五年十二月，Eason 和 Nick 開著車，在北海道追了六天的雪。這是我們的回憶錄。",
    "place": null
  },
  {
    "time": "",
    "tag": "路線",
    "title": "小樽 → 二世谷 → 札幌",
    "note": "小樽連住三晚，二世谷一晚，札幌一晚",
    "photos": [
      "map"
    ],
    "narration": "路線從小樽出發，滑札幌國際和手稻，再往二世谷，最後回到札幌。",
    "place": null
  },
  {
    "time": "",
    "tag": "數字",
    "title": "6 天 5 夜",
    "note": "三大雪區・兩場溫泉・一次雪景海釣",
    "photos": [
      "p23"
    ],
    "narration": "六天五夜，三大雪區、兩場溫泉，還有一次在雪景裡的海釣。",
    "place": null
  }
];
