// ============================================================
// 檔案名稱：data.ts
// 中文名稱：Day 5資料
// 功能說明：本章步驟資料（網頁版與手機版共用的單一來源）
// 所屬模組：chapters/07-day5
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import type { ChapterMeta, Step } from "../../registry/trip";

export const meta: ChapterMeta = {
  "dtag": "DAY 05 · 12.24 THU",
  "dtitle": "採買 → 仙台港 → 返台"
};

export const steps: Step[] = [
  {
    "kind": "list",
    "tag": "08:00–09:30",
    "title": "早餐・打包・退房",
    "items": [
      [
        "08:00",
        "飯店早餐、整理最後行李"
      ],
      [
        "打包",
        "雪具打包、退房"
      ],
      [
        "確認",
        "託運件數與重量符合虎航規定"
      ]
    ],
    "narration": "Day 5，十二月二十四日。早餐、打包雪具、退房，確認託運件數和重量符合虎航規定。"
  },
  {
    "kind": "list",
    "tag": "10:00 起",
    "title": "仙台市區伴手禮",
    "items": [
      [
        "萩之月",
        "仙台經典伴手禮"
      ],
      [
        "毛豆麻糬",
        "ずんだ餅"
      ]
    ],
    "narration": "上午逛仙台市區，買萩之月、毛豆麻糬當伴手禮。"
  },
  {
    "kind": "stat",
    "tag": "10:00–15:00",
    "big": "Outlet",
    "title": "三井 Outlet Park 仙台港",
    "sub": "午餐與最後購物",
    "maps": [
      [
        "三井 Outlet Park 仙台港",
        "Mitsui Outlet Park Sendai Port"
      ]
    ],
    "narration": "接著到三井 Outlet Park 仙台港午餐、最後購物。"
  },
  {
    "kind": "route",
    "tag": "還車 → 返台",
    "a": [
      "加油・還車",
      "15:00"
    ],
    "b": [
      "仙台機場",
      "17:10"
    ],
    "mid": "接駁報到 · IT255 19:40",
    "note": "加滿油保留收據；23:00 抵桃園",
    "maps": [
      [
        "仙台機場",
        "Sendai Airport"
      ]
    ],
    "narration": "三點加油，留收據，還車驗車搭接駁，五點十分前到機場報到，搭 IT255 回家。"
  }
];
