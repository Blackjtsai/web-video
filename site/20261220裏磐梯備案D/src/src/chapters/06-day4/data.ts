// ============================================================
// 檔案名稱：data.ts
// 中文名稱：Day 4資料
// 功能說明：本章步驟資料（網頁版與手機版共用的單一來源）
// 所屬模組：chapters/06-day4
// 建立日期：2026-12-13
// 修改日期：2026-12-13
// 開發者　：Claude
// ============================================================

import type { ChapterMeta, Step } from "../../registry/trip";

export const meta: ChapterMeta = {
  "dtag": "DAY 04 · 12.23 WED",
  "dtitle": "最後一滑 → 郡山慶功",
  "hotel": {
    "name": "郡山康福特酒店",
    "en": "Comfort Hotel Koriyama",
    "q": "Comfort Hotel Koriyama",
    "note": "郡山站東口步行約 3 分・含早餐・免費私人停車",
    "meal": "bf"
  }
};

export const steps: Step[] = [
  {
    "kind": "list",
    "tag": "07:00 · 退房",
    "title": "早餐・行李上車",
    "items": [
      [
        "早餐",
        "飯店早餐、整理雪具"
      ],
      [
        "退房",
        "11:00 前，結清入湯稅"
      ],
      [
        "車輛",
        "清除車頂積雪再出發"
      ]
    ],
    "maps": [
      [
        "裏磐梯湖畔渡假村 五色之森",
        "Urabandai Lake Resort Goshiki no Mori"
      ]
    ],
    "narration": "Day 4，十二月二十三日。早餐後整理行李、退房，結清入湯稅，清掉車頂積雪再出發。"
  },
  {
    "kind": "list",
    "tag": "滑雪 Day 3 · 09:00–15:30",
    "title": "裏磐梯最後一滑",
    "items": [
      [
        "A",
        "續滑貓魔北區"
      ],
      [
        "B",
        "或轉戰 Grandeco"
      ],
      [
        "收工",
        "15:30 纜車結束後下山"
      ]
    ],
    "maps": [
      [
        "星野貓魔北區",
        "Hoshino Resorts Nekoma Mountain Ski Resort"
      ],
      [
        "Grandeco Snow Resort",
        "Grandeco Snow Resort Urabandai"
      ]
    ],
    "narration": "九點到十五點半，裏磐梯最後一天滑雪，貓魔北區或 Grandeco，依雪況選擇。十五點半纜車結束就收工下山。"
  },
  {
    "kind": "route",
    "tag": "離開雪場 → 郡山",
    "a": [
      "裏磐梯",
      "16:00"
    ],
    "b": [
      "郡山站前",
      "17:15"
    ],
    "mid": "磐越道 · 約 57 km · 58 分–1h15",
    "note": "一路高速公路，冬季雪地預留時間",
    "maps": [
      [
        "郡山康福特酒店",
        "Comfort Hotel Koriyama"
      ]
    ],
    "narration": "十六點離開雪場，走磐越道下山約五十七公里，約五十八分鐘到一小時十五分，一路高速公路平緩好開。"
  },
  {
    "kind": "cards",
    "tag": "17:30 入住",
    "title": "郡山康福特酒店",
    "cards": [
      [
        "🏨",
        "站前東口步行約 3 分",
        "Comfort Hotel Koriyama"
      ],
      [
        "🅿️",
        "免費私人停車",
        "停妥後卸下雪具"
      ],
      [
        "🍳",
        "含免費早餐",
        "標準雙床房 × 2＋雙人房 × 1"
      ],
      [
        "🧳",
        "稍作休息",
        "準備慶功晚餐"
      ]
    ],
    "maps": [
      [
        "郡山康福特酒店",
        "Comfort Hotel Koriyama"
      ]
    ],
    "narration": "十七點半入住郡山康福特酒店，在郡山站東口步行三分鐘，有免費私人停車場，卸下雪具稍作休息。"
  },
  {
    "kind": "cards",
    "tag": "18:30 後",
    "title": "郡山站前慶功晚餐",
    "cards": [
      [
        "🥩",
        "燒肉",
        "福島牛・米澤牛"
      ],
      [
        "🥟",
        "圓盤餃子",
        "郡山名物"
      ],
      [
        "🍶",
        "居酒屋",
        "慶功收尾"
      ],
      [
        "💊",
        "藥妝採買",
        "穿過自由通路逛西口商店街"
      ]
    ],
    "maps": [
      [
        "郡山站",
        "Koriyama Station"
      ]
    ],
    "narration": "十八點半後，郡山站前慶功晚餐：燒肉、圓盤餃子或居酒屋，也可以順路逛藥妝店。"
  }
];
