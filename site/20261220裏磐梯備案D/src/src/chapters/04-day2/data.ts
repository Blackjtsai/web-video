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
  "dtitle": "名取 → 貓魔北區 → 五色之森",
  "hotel": {
    "name": "裏磐梯湖畔渡假村 五色之森",
    "en": "Urabandai Lake Resort Goshiki no Mori",
    "q": "Urabandai Lake Resort Goshiki no Mori",
    "note": "連住 2 晚・檜原湖畔・主樓標準雙床間 × 3",
    "meal": null
  }
};

export const steps: Step[] = [
  {
    "kind": "list",
    "tag": "06:30 出發",
    "title": "早餐・退房・行李上車",
    "items": [
      [
        "06:30",
        "名取飯店免費早餐"
      ],
      [
        "退房",
        "名取交流道就在飯店旁"
      ],
      [
        "路線",
        "上仙台東部道路轉東北道南下"
      ]
    ],
    "maps": [
      [
        "VALUE THE HOTEL 名取",
        "VALUE THE HOTEL Sendai Natori"
      ]
    ],
    "narration": "Day 2，十二月二十一日。六點半到七點半在名取飯店吃免費早餐、退房。名取交流道就在飯店旁，出發就能上高速。"
  },
  {
    "kind": "route",
    "tag": "名取 → 貓魔北區",
    "a": [
      "名取酒店",
      "07:30"
    ],
    "b": [
      "貓魔北區",
      "09:45"
    ],
    "mid": "東北道 → 磐越道 · 約 155 km · 2h15",
    "note": "在豬苗代磐梯高原 IC 下交流道上山",
    "maps": [
      [
        "星野貓魔北區",
        "Hoshino Resorts Nekoma Mountain Ski Resort"
      ]
    ],
    "narration": "自駕前往貓魔北區，約一百五十五公里，預估兩小時十五分。走東北道轉磐越道，在豬苗代磐梯高原交流道下。"
  },
  {
    "kind": "stat",
    "tag": "滑雪 Day 1・10:00–15:30",
    "big": "4 座吊椅",
    "title": "星野貓魔北區",
    "sub": "官網 12/14：北區 4 座吊椅、6 條雪道開放；南區原訂 12/18 開放，可能再延後",
    "extra": [
      "導航設「ネコマ マウンテン 北エリア」",
      "保護單板板底，未壓雪的窄道放慢"
    ],
    "maps": [
      [
        "星野貓魔北區",
        "Hoshino Resorts Nekoma Mountain Ski Resort"
      ]
    ],
    "narration": "十點到十五點半，貓魔北區滑雪第一天。官網十二月十四日公告，北區四座吊椅、六條雪道開放。南區原訂十八日開放，可能再延後。"
  },
  {
    "kind": "cards",
    "tag": "15:45 入住",
    "title": "五色之森",
    "cards": [
      [
        "🏨",
        "距雪場約 6.7 km",
        "車程約 10 分"
      ],
      [
        "♨️",
        "館內露天風呂",
        "入住後泡湯消除疲勞"
      ],
      [
        "🛏️",
        "標準雙床間 × 3",
        "每間私人衛浴＋浴缸"
      ],
      [
        "🅿️",
        "免費停車",
        "卸下雪具"
      ]
    ],
    "maps": [
      [
        "裏磐梯湖畔渡假村 五色之森",
        "Urabandai Lake Resort Goshiki no Mori"
      ]
    ],
    "narration": "下午三點四十五分到五點半，入住五色之森，距雪場約六點七公里、十分鐘。入住後可以泡館內的露天風呂，消除疲勞。"
  },
  {
    "kind": "list",
    "tag": "17:30 後 · 晚餐",
    "title": "兩種選擇",
    "items": [
      [
        "A",
        "7-Eleven 裏磐梯店買回房間（距飯店 2.6 km・約 5 分）"
      ],
      [
        "B",
        "開車下山到豬苗代吃熱食"
      ],
      [
        "提醒",
        "冬天雪地不建議步行去超商"
      ]
    ],
    "maps": [
      [
        "York Benimaru 豬苗代",
        "York Benimaru Inawashiro"
      ]
    ],
    "narration": "晚餐有兩個選擇：順路去 7-Eleven 裏磐梯店買回房間吃，距飯店二點六公里；或開車下山去豬苗代吃熱食。冬天雪地，不建議步行去超商。"
  }
];
