// ============================================================
// 檔案名稱：data.ts
// 中文名稱：Day 5資料
// 功能說明：本章步驟資料（網頁版、手機版、結尾頁共用）
// 所屬模組：chapters/06-day5
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================
import type { ChapterMeta, Step } from "../../registry/trip";

export const meta: ChapterMeta = {
  "dtag": "DAY 5 · 12.10 WED",
  "dtitle": "Grand Hirafu → 札幌",
  "route": [
    [
      "TORIFITO HOTEL&POD NISEKO",
      "42.8883,140.7505"
    ],
    [
      "二世谷 Grand Hirafu",
      "42.8617,140.6986"
    ],
    [
      "中山峠（夜駕途中）",
      "42.8714,141.1147"
    ],
    [
      "札幌公園飯店",
      "43.0476,141.3558"
    ]
  ],
  "hotel": [
    "札幌公園飯店",
    "43.0476,141.3558"
  ]
};

export const steps: Step[] = [
  {
    "time": "07:34",
    "tag": "美食",
    "title": "悠閒早餐",
    "note": "飯店大廳與餐廳",
    "photos": [
      "p40",
      "p38"
    ],
    "narration": "第五天的早上很悠閒，在飯店慢慢吃早餐。",
    "place": [
      "TORIFITO HOTEL&POD NISEKO",
      "42.8883,140.7505"
    ]
  },
  {
    "time": "08:21",
    "tag": "休閒",
    "title": "室內推桿",
    "note": "出發前練兩桿",
    "photos": [
      "p41"
    ],
    "narration": "出發前還在飯店裡推了幾桿。",
    "place": [
      "TORIFITO HOTEL&POD NISEKO",
      "42.8883,140.7505"
    ]
  },
  {
    "time": "09:33",
    "tag": "滑雪",
    "title": "Grand Hirafu",
    "note": "二世谷東急售票處",
    "photos": [
      "p44"
    ],
    "narration": "九點半到二世谷東急 Grand Hirafu，準備上山。",
    "place": [
      "二世谷 Grand Hirafu",
      "42.8617,140.6986"
    ]
  },
  {
    "time": "15:35",
    "tag": "滑雪",
    "title": "羊蹄山",
    "note": "收板前的絕景",
    "photos": [
      "p46",
      "p45"
    ],
    "narration": "下午收板前，羊蹄山就在眼前。",
    "place": [
      "二世谷 Grand Hirafu",
      "42.8617,140.6986"
    ]
  },
  {
    "time": "17:44",
    "tag": "自駕",
    "title": "夜駕回札幌",
    "note": "經中山峠、定山溪返回市區",
    "photos": [
      "p47"
    ],
    "narration": "天黑後經過中山峠，一路開回札幌。",
    "place": [
      "中山峠（夜駕途中）",
      "42.8714,141.1147"
    ]
  }
];
