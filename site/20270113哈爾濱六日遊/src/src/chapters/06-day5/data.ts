// ============================================================
// 檔案名稱：data.ts
// 中文名稱：Day 5資料
// 功能說明：本章步驟資料（網頁版與手機版共用的單一來源）
// 所屬模組：chapters/06-day5
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================

import type { ChapterMeta, Step } from "../../registry/trip";

export const meta: ChapterMeta = {
  "dtag": "DAY 05 · 01.17 SUN",
  "dtitle": "早市採買 → 高鐵回北京",
  "hotel": {
    "name": "北京首都機場華美達酒店",
    "en": "Ramada by Wyndham Beijing Airport",
    "q": "Ramada by Wyndham Beijing Airport",
    "note": "順義區天竺府前一街 13 號・24 小時免費 T3 接駁巴士",
    "meal": null
  }
};

export const steps: Step[] = [
  {
    "tag": "08:00–10:30",
    "title": "早市美食・伴手禮",
    "cards": [
      [
        "🥟",
        "道里菜市場／紅專街早市",
        "炸糕・蛋堡・豆腐腦"
      ],
      [
        "🌭",
        "秋林里道斯",
        "紅腸"
      ],
      [
        "🍞",
        "大列巴",
        "俄式大麵包"
      ]
    ],
    "maps": [
      [
        "道里菜市場",
        "Daoli Vegetable Market Harbin"
      ],
      [
        "秋林里道斯",
        "Qiulin Lidaosi Harbin"
      ]
    ],
    "kind": "cards",
    "narration": "第五天早上八點到十點半逛早市，道里菜市場或紅專街，吃炸糕、蛋堡和豆腐腦，順道去秋林里道斯買紅腸和大列巴當伴手禮。"
  },
  {
    "tag": "前往西站",
    "a": [
      "亞朵飯店",
      "11:30"
    ],
    "b": [
      "哈爾濱西站",
      "≈ 12:00"
    ],
    "mid": "車程 20–25 分",
    "note": "務必提早 45 分鐘到站，走台胞證人工通道",
    "maps": [
      [
        "哈爾濱西站",
        "Harbin West Railway Station"
      ]
    ],
    "kind": "route",
    "narration": "十一點半回飯店領行李，搭車到哈爾濱西站，要提早四十五分鐘到站，因為台胞證要走人工通道。"
  },
  {
    "tag": "京哈高鐵",
    "a": [
      "哈爾濱西站",
      "≈ 13:00"
    ],
    "b": [
      "北京朝陽站",
      "≈ 18:00"
    ],
    "mid": "約 4.5–5 小時",
    "note": "12/30 搶票",
    "maps": [
      [
        "北京朝陽站",
        "Beijing Chaoyang Railway Station"
      ]
    ],
    "kind": "route",
    "narration": "下午一點搭京哈高鐵回北京朝陽站，大約四個半到五個小時，傍晚六點左右抵達。"
  },
  {
    "tag": "18:00 後",
    "title": [
      "北京首都機場",
      "華美達酒店"
    ],
    "sub": "24 小時免費 T3 接駁巴士",
    "chips": [
      "距 T3 5–10 分",
      "免費接駁",
      "預約隔日送機"
    ],
    "maps": [
      [
        "華美達酒店",
        "Ramada by Wyndham Beijing Airport"
      ]
    ],
    "kind": "hero",
    "narration": "朝陽站直接搭計程車或滴滴去首都機場華美達酒店，二十五到三十分鐘。入住後記得向櫃台預約隔天早上的免費送機接駁車。"
  }
];
