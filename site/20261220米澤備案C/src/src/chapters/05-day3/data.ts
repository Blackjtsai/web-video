// ============================================================
// 檔案名稱：data.ts
// 中文名稱：Day 3資料
// 功能說明：本章步驟資料（網頁版與手機版共用的單一來源）
// 所屬模組：chapters/05-day3
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import type { ChapterMeta, Step } from "../../registry/trip";

export const meta: ChapterMeta = {
  "dtag": "DAY 03 · 12.22 TUE",
  "dtitle": "天元台 Day 2 → 決策夜",
  "hotel": {
    "name": "Hotel Montoview Yonezawa",
    "en": "Hotel Montoview Yonezawa",
    "q": "Hotel Montoview Yonezawa",
    "note": "連住第 2 晚・退房 10:00 前",
    "meal": "bf"
  }
};

export const steps: Step[] = [
  {
    "kind": "list",
    "tag": "07:30 出發",
    "title": "早餐 → 天元台山麓",
    "items": [
      [
        "07:30",
        "飯店免費早餐、著裝出發"
      ],
      [
        "車程",
        "米澤市區 → 白布山麓約 30–35 分"
      ],
      [
        "備案",
        "雪況不佳可改開 1 小時南下貓魔北區"
      ]
    ],
    "maps": [
      [
        "天元台高原滑雪場",
        "Tengendai Kogen Ski Resort Yonezawa"
      ]
    ],
    "narration": "Day 3，十二月二十二日。早餐後開三十到三十五分鐘上白布溫泉山麓。如果天元台雪況不理想，也可以改開一小時南下貓魔北區。"
  },
  {
    "kind": "stat",
    "tag": "滑雪 Day 2・09:00–15:45",
    "big": "天元台",
    "title": "第二天續滑",
    "sub": "目前滑走範圍可能隨降雪與氣溫調整，進場前看官網「ゲレンデ状況」",
    "extra": [
      "雪質變化時多加留意",
      "工作人員通知的滑走範圍請遵守"
    ],
    "maps": [
      [
        "天元台高原滑雪場",
        "Tengendai Kogen Ski Resort Yonezawa"
      ]
    ],
    "narration": "天元台滑雪第二天。下山後可以順路去白布溫泉日歸湯泡一下，消除疲勞。"
  },
  {
    "kind": "cards",
    "tag": "下山後",
    "title": "白布溫泉＋米澤晚餐",
    "cards": [
      [
        "♨️",
        "白布溫泉日歸湯",
        "中屋別館不動閣等，需先確認日歸時段"
      ],
      [
        "🍜",
        "米澤拉麵",
        "在地人氣麵食"
      ],
      [
        "🍶",
        "居酒屋",
        "慢慢逛市區"
      ],
      [
        "🛏️",
        "回米澤休息",
        "17:30 後"
      ]
    ],
    "maps": [
      [
        "Hotel Montoview Yonezawa",
        "Hotel Montoview Yonezawa"
      ]
    ],
    "narration": "傍晚回米澤，晚餐吃米澤拉麵或居酒屋，慢慢逛市區。"
  },
  {
    "kind": "list",
    "tag": "決策夜 · 21:00",
    "title": "Day 4 走哪條？",
    "items": [
      [
        "C-1",
        "藏王有開 → 北上藏王，住仙台"
      ],
      [
        "C-2",
        "藏王沒開 → 南下裏磐梯，住郡山"
      ],
      [
        "確認",
        "拍板後確認第四晚住宿"
      ]
    ],
    "narration": "今晚是決策夜。看藏王雪況公告，決定明天北上；看 Grandeco 和貓魔北區的公告，決定明天南下。拍板後記得確認第四晚住宿。"
  }
];
