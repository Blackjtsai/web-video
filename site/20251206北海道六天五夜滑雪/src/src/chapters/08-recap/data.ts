// ============================================================
// 檔案名稱：data.ts
// 中文名稱：回味資料
// 功能說明：本章步驟資料（網頁版、手機版、結尾頁共用）
// 所屬模組：chapters/08-recap
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================
import type { ChapterMeta, Step } from "../../registry/trip";

export const meta: ChapterMeta = {
  "dtag": "MEMORIES",
  "dtitle": "這趟最想再來一次的",
  "route": [],
  "hotel": null
};

export const steps: Step[] = [
  {
    "time": "",
    "tag": "亮點",
    "title": "湯之花 朝里殿",
    "note": "滑完雪泡湯、吃便當",
    "photos": [
      "p12"
    ],
    "narration": "最想再來一次的，第一個是朝里殿的溫泉和便當。",
    "place": [
      "湯之花 朝里殿",
      "43.1576,141.0440"
    ]
  },
  {
    "time": "",
    "tag": "亮點",
    "title": "忍路雪景海釣",
    "note": "滑雪行程裡的意外收穫",
    "photos": [
      "p32"
    ],
    "narration": "第二個是忍路的雪景海釣。",
    "place": [
      "忍路漁港",
      "43.2108,140.8584"
    ]
  },
  {
    "time": "",
    "tag": "下次見",
    "title": "三大雪區",
    "note": "札幌國際・手稻・二世谷",
    "photos": [
      "p46"
    ],
    "narration": "還有三大雪區的粉雪。北海道，我們下次再來。",
    "place": null
  }
];
