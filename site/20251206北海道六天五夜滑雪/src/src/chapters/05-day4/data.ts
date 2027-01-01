// ============================================================
// 檔案名稱：data.ts
// 中文名稱：Day 4資料
// 功能說明：本章步驟資料（網頁版、手機版、結尾頁共用）
// 所屬模組：chapters/05-day4
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================
import type { ChapterMeta, Step } from "../../registry/trip";

export const meta: ChapterMeta = {
  "dtag": "DAY 4 · 12.09 TUE",
  "dtitle": "忍路海釣 → 二世谷 HANAZONO",
  "route": [
    [
      "小樽運河托麗芙特酒店",
      "43.1987,141.0007"
    ],
    [
      "忍路漁港",
      "43.2108,140.8584"
    ],
    [
      "二世谷 HANAZONO",
      "42.8930,140.7000"
    ],
    [
      "俱知安晚餐（漢堡）",
      "42.8936,140.7518"
    ],
    [
      "TORIFITO HOTEL&POD NISEKO",
      "42.8883,140.7505"
    ]
  ],
  "hotel": [
    "TORIFITO HOTEL&POD NISEKO",
    "42.8883,140.7505"
  ]
};

export const steps: Step[] = [
  {
    "time": "07:58",
    "tag": "海釣",
    "title": "忍路漁港",
    "note": "退房後先繞去海邊",
    "photos": [
      "p30"
    ],
    "narration": "第四天退房後，先往余市方向，繞到忍路漁港。",
    "place": [
      "忍路漁港",
      "43.2108,140.8584"
    ]
  },
  {
    "time": "08:33",
    "tag": "海釣",
    "title": "雪景海釣",
    "note": "雪山、海灣，和一支釣竿",
    "photos": [
      "p31",
      "p32"
    ],
    "narration": "白雪蓋著山頭，海水清透，在這裡拋竿是整趟最特別的早晨。",
    "place": [
      "忍路漁港",
      "43.2108,140.8584"
    ]
  },
  {
    "time": "11:12",
    "tag": "滑雪",
    "title": "二世谷 HANAZONO",
    "note": "抵達二世谷",
    "photos": [
      "p33",
      "p34"
    ],
    "narration": "十一點多抵達二世谷 HANAZONO。",
    "place": [
      "二世谷 HANAZONO",
      "42.8930,140.7000"
    ]
  },
  {
    "time": "12:32",
    "tag": "滑雪",
    "title": "滑向 Grand Hirafu",
    "note": "山上風大雪厚，看地圖確認位置",
    "photos": [
      "p35",
      "p36"
    ],
    "narration": "一路滑到和 Grand Hirafu 的交界，停下來看看全區地圖。",
    "place": [
      "二世谷 HANAZONO",
      "42.8930,140.7000"
    ]
  },
  {
    "time": "17:16",
    "tag": "美食",
    "title": "俱知安漢堡晚餐",
    "note": "漢堡配薯條",
    "photos": [
      "p37"
    ],
    "narration": "傍晚回到俱知安，用漢堡和薯條收尾。",
    "place": [
      "俱知安晚餐（漢堡）",
      "42.8936,140.7518"
    ]
  }
];
