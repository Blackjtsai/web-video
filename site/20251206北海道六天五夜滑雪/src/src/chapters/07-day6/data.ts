// ============================================================
// 檔案名稱：data.ts
// 中文名稱：Day 6資料
// 功能說明：本章步驟資料（網頁版、手機版、結尾頁共用）
// 所屬模組：chapters/07-day6
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================
import type { ChapterMeta, Step } from "../../registry/trip";

export const meta: ChapterMeta = {
  "dtag": "DAY 6 · 12.11 THU",
  "dtitle": "札幌 → 新千歲機場返台",
  "route": [
    [
      "札幌公園飯店",
      "43.0476,141.3558"
    ],
    [
      "新千歲機場",
      "New Chitose Airport"
    ]
  ],
  "hotel": null
};

export const steps: Step[] = [
  {
    "time": "06:25",
    "tag": "風景",
    "title": "窗外的中島公園",
    "note": "清晨的札幌",
    "photos": [
      "p48"
    ],
    "narration": "最後一天清晨，窗外是中島公園的雪景。",
    "place": [
      "札幌公園飯店",
      "43.0476,141.3558"
    ]
  },
  {
    "time": "07:43",
    "tag": "自駕",
    "title": "挖車出發",
    "note": "一夜大雪，先清車再上路",
    "photos": [
      "p50"
    ],
    "narration": "一整夜的雪把車蓋住了，清乾淨才能出發。",
    "place": [
      "札幌公園飯店",
      "43.0476,141.3558"
    ]
  },
  {
    "time": "約 09:30",
    "tag": "交通",
    "title": "加油還車",
    "note": "機場周邊加滿油、歸還租賃車",
    "photos": [],
    "narration": "到機場附近加滿油，把車還回去。",
    "place": [
      "機場周邊租車行（位置未確認）",
      "New Chitose Airport Car Rental"
    ]
  },
  {
    "time": "10:57",
    "tag": "交通",
    "title": "新千歲機場",
    "note": "下午搭機返台",
    "photos": [
      "p51"
    ],
    "narration": "十點五十七分抵達機場，窗外還在下雪。下午搭機回家。",
    "place": [
      "新千歲機場",
      "New Chitose Airport"
    ]
  }
];
