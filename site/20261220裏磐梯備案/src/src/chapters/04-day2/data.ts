// ============================================================
// 檔案名稱：data.ts
// 中文名稱：Day 2資料
// 功能說明：本章步驟資料（網頁版與手機版共用的單一來源）
// 所屬模組：chapters/04-day2
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import type { ChapterMeta, Step } from "../../registry/trip";

export const meta: ChapterMeta = {
  "dtag": "DAY 02 · 12.21 MON",
  "dtitle": "名取 → 裏磐梯 Grandeco",
  "hotel": {
    "name": "2nd House（暫定）",
    "en": "2nd House Urabandai",
    "q": "2nd House Kitashiobara Hibara Kenga-mine 1093-275",
    "note": "裏磐梯高原湖畔・入住 17:00–20:00・不含餐・附廚房・共用衛浴・免費停車",
    "meal": null
  }
};

export const steps: Step[] = [
  {
    "kind": "route",
    "tag": "名取 → 裏磐梯",
    "a": [
      "名取酒店",
      "07:30"
    ],
    "b": [
      "裏磐梯",
      "09:45"
    ],
    "mid": "東北道 → 磐越道 · 155 km",
    "note": "正常約 2h10，冬季預留 2h15–2h30；06:30 早餐、退房",
    "maps": [
      [
        "Grandeco Snow Resort",
        "Grandeco Snow Resort Urabandai"
      ]
    ],
    "narration": "Day 2，十二月二十一日。早餐後從名取交流道上東北道，轉磐越道，約一百五十五公里，冬季預留兩個半小時。"
  },
  {
    "kind": "stat",
    "tag": "滑雪 Day 1・10:00–16:00",
    "big": "2 條",
    "title": "Grandeco Snow Resort",
    "sub": "12/13 僅開山頂段 2 條路線（Main Street 上段與 Wave Line，雪深 30 cm）；12/19 起每日看官網公告",
    "extra": [
      "海拔約 1,010 m 起；纜車與第二吊椅營運中",
      "租雪具・購票・午餐都在雪場解決"
    ],
    "maps": [
      [
        "Grandeco Snow Resort",
        "Grandeco Snow Resort Urabandai"
      ]
    ],
    "narration": "十點開滑 Grandeco 雪場。十二月十三日官網只開山頂段兩條路線，實際開放範圍十九日起每天看公告。雪具、買票、午餐都在雪場解決。"
  },
  {
    "kind": "route",
    "tag": "雪場 → 住宿",
    "a": [
      "Grandeco",
      "16:30"
    ],
    "b": [
      "2nd House",
      "17:30"
    ],
    "mid": "建議 17:30 前抵達",
    "note": "最晚入住 20:00；順道豬苗代超市採買晚餐食材",
    "maps": [
      [
        "2nd House",
        "2nd House Kitashiobara Hibara Kenga-mine 1093-275"
      ],
      [
        "York Benimaru 豬苗代",
        "York Benimaru Inawashiro"
      ]
    ],
    "narration": "下午四點半到五點半入住 2nd House，最晚二十點。建議五點半前抵達，順路去豬苗代超市採買。"
  },
  {
    "kind": "list",
    "tag": "晚餐",
    "title": "自煮或市區",
    "items": [
      [
        "選項 A",
        "木屋自煮火鍋"
      ],
      [
        "選項 B",
        "豬苗代市區餐廳"
      ],
      [
        "提醒",
        "高原周邊餐廳 17:00–19:00 打烊"
      ]
    ],
    "narration": "晚餐木屋自煮火鍋，或到豬苗代市區吃飯。注意高原周邊餐廳很早打烊。"
  },
  {
    "kind": "stat",
    "tag": "泡湯",
    "big": "♨️",
    "title": "裏磐梯日歸溫泉",
    "sub": "湖畔飯店日歸湯，多營業至 20:00–21:00",
    "narration": "想泡湯，可以開車到裏磐梯湖畔飯店的日歸溫泉，多數營業到二十點到二十一點。"
  }
];
