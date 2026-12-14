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
  "dtitle": "名取 → 天元台 → 米澤",
  "hotel": {
    "name": "Hotel Montoview Yonezawa",
    "en": "Hotel Montoview Yonezawa",
    "q": "Hotel Montoview Yonezawa",
    "note": "連住 2 晚・米澤市門東町・含早餐",
    "meal": "bf"
  }
};

export const steps: Step[] = [
  {
    "kind": "route",
    "tag": "名取 → 天元台",
    "a": [
      "名取酒店",
      "07:45"
    ],
    "b": [
      "白布山麓",
      "09:30"
    ],
    "mid": "東北道 → 國道 13 號 · 約 1h45",
    "note": "07:00 免費早餐；過米澤後轉縣道上白布溫泉山路約 25 分",
    "maps": [
      [
        "天元台高原滑雪場",
        "Tengendai Kogen Ski Resort Yonezawa"
      ]
    ],
    "narration": "Day 2，十二月二十一日。早上七點用完早餐，從名取上東北道，轉國道十三號直達米澤，約一小時四十五分。"
  },
  {
    "kind": "stat",
    "tag": "上山",
    "big": "纜車",
    "title": "白布山麓 → 天元台高原",
    "sub": "山麓停車場搭大型纜車上山；官網平日纜車 08:20 起、吊椅 08:30 起",
    "extra": [
      "纜車 08:00–17:00（平日 08:20 起）",
      "吊椅 08:10–16:00（平日 08:30 起）"
    ],
    "maps": [
      [
        "天元台高原滑雪場",
        "Tengendai Kogen Ski Resort Yonezawa"
      ]
    ],
    "narration": "抵達天元台山麓停車場後，搭大型纜車上山。官網寫平日纜車八點二十分開始運行，想多滑一點可以早點出發。"
  },
  {
    "kind": "stat",
    "tag": "滑雪 Day 1・10:00–15:45",
    "big": "天元台",
    "title": "雪場基地 1,350 m・北望台 1,820 m",
    "sub": "しゃくなげ＋しらかば雪道可滑；雪質偏硬，單板請避開石頭露出區",
    "extra": [
      "16:00 搭纜車下山，開車回米澤",
      "保護板底，傍晚山路放慢"
    ],
    "maps": [
      [
        "天元台高原滑雪場",
        "Tengendai Kogen Ski Resort Yonezawa"
      ]
    ],
    "narration": "天元台滑雪第一天。上山有纜車和吊椅，しゃくなげ雪道和しらかば雪道目前可滑。下午四點前後搭纜車下山，保護好板底。"
  },
  {
    "kind": "cards",
    "tag": "入住 · 米澤",
    "title": "Hotel Montoview",
    "cards": [
      [
        "🛏️",
        "豪華雙床房 × 2",
        "每間 2 人・含早餐"
      ],
      [
        "🛏️",
        "標準單人房 × 1",
        "含早餐"
      ],
      [
        "🅿️",
        "私人停車每日 ¥300",
        "免預約"
      ],
      [
        "📍",
        "米澤市門東町",
        "步行可達米澤牛老店"
      ]
    ],
    "maps": [
      [
        "Hotel Montoview Yonezawa",
        "Hotel Montoview Yonezawa"
      ]
    ],
    "narration": "回到米澤市區，入住 Hotel Montoview Yonezawa。豪華雙床房兩間、標準單人房一間，含早餐。私人停車每天三百日圓，不用預約。"
  },
  {
    "kind": "list",
    "tag": "晚餐 · 米澤牛",
    "title": "市中心步行即達",
    "items": [
      [
        "燒肉",
        "正宗米澤牛燒肉"
      ],
      [
        "壽喜燒",
        "老店壽喜燒"
      ],
      [
        "提醒",
        "5 人建議提前訂位"
      ]
    ],
    "narration": "晚餐吃米澤牛。飯店在市中心門東町，步行就有燒肉、壽喜燒老店，五個人建議先訂位。"
  }
];
