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
  "dtitle": "裏磐梯滑雪 Day 2",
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
    "tag": "07:00 早餐 · 選雪場",
    "title": "今日二選一",
    "items": [
      [
        "A",
        "續滑貓魔北區（車程約 10 分）"
      ],
      [
        "B",
        "切換 Grandeco（車程約 30 分）"
      ],
      [
        "原則",
        "早餐時看官網最新雪道公告"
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
    "narration": "Day 3，十二月二十二日。早餐時看官網最新雪道公告，決定續滑貓魔北區，車程十分鐘；或切換到 Grandeco，車程約三十分鐘。飯店也有免費接駁車，時刻表出發前先確認。"
  },
  {
    "kind": "trail",
    "tag": "雪場特色 · Grandeco",
    "title": "Grandeco 雪道一覽",
    "sub": "磐梯山與檜原湖景，九條雪道各程度都有",
    "features": [
      "Powder 粉雪區：官網稱東北屈指的名場（700 m・26°）",
      "View 雪道可眺望磐梯山與檜原湖",
      "Main Street 2.5 km 初級也能滑；接 Forest 全長約 4 km",
      "纜車：1 座纜車＋3 座四人吊椅；12/13 僅纜車與第二吊椅運行，Main Street 局部開放",
      "雪道從 10° 森林緩坡到 33° Fall Line"
    ],
    "groups": [
      {
        "title": "9 條雪道・長度與最大坡度",
        "courses": [
          [
            "Main Street",
            "b",
            2500,
            23
          ],
          [
            "Forest",
            "b",
            1500,
            10
          ],
          [
            "The Rock",
            "a",
            1400,
            28
          ],
          [
            "Tree",
            "b",
            1300,
            22
          ],
          [
            "Powder",
            "a",
            700,
            26
          ],
          [
            "View",
            "m",
            450,
            25
          ],
          [
            "Freeride",
            "a",
            450,
            28
          ],
          [
            "Alpen",
            "m",
            400,
            23
          ],
          [
            "Fall Line",
            "m",
            200,
            33
          ]
        ]
      }
    ],
    "note": "程度依官網文字：Powder 建議上級、Alpen 與 Fall Line 為中級以上。此圖為依官網數據重繪，非官方雪道圖。",
    "links": [
      [
        "Grandeco 官方雪道圖",
        "https://grandecoresort.co.jp/snow/course/"
      ],
      [
        "雪道圖 PDF",
        "https://grandecoresort.co.jp/wp-content/themes/snow/assets/images/course/GRANDECO_map.pdf"
      ]
    ],
    "maps": [
      [
        "Grandeco Snow Resort",
        "Grandeco Snow Resort Urabandai"
      ]
    ],
    "narration": "Grandeco 有九條雪道，Main Street 長兩千五百公尺，Powder 是粉雪區，View 雪道可以眺望磐梯山與檜原湖。實際開放範圍看官網公告。"
  },
  {
    "kind": "trail",
    "tag": "雪場特色 · 貓魔北區",
    "title": "星野貓魔北區",
    "sub": "朝北保雪，雪質輕細",
    "features": [
      "朝北坡面，雪質輕細、保雪佳",
      "視野望向磐梯山與檜原湖",
      "Deep 區：官網標示旺季為粉雪保證區",
      "Friendly Cat Express：新手首選（新手券 ¥2,500）",
      "Step-Up Park NORTH：入門到中級公園",
      "全山 33 雪道；南區原訂 12/12 開，延至 12/18"
    ],
    "groups": [
      {
        "title": "Devil Cat Chair",
        "courses": [
          [
            "Devil 1",
            "m"
          ],
          [
            "Devil 2",
            "a"
          ],
          [
            "Devil 3",
            "m"
          ]
        ]
      },
      {
        "title": "Forest Cat Chair",
        "courses": [
          [
            "Forest 1",
            "m"
          ],
          [
            "Forest 2",
            "a"
          ],
          [
            "Forest 3",
            "m"
          ]
        ]
      },
      {
        "title": "Deep Cat Chair",
        "courses": [
          [
            "Deep 1",
            "a"
          ],
          [
            "Deep 2",
            "m"
          ]
        ]
      },
      {
        "title": "Friendly Cat Express",
        "courses": [
          [
            "Friendly Slope",
            "b"
          ]
        ]
      },
      {
        "title": "Excite Cat Chair（12/13 暫停）",
        "courses": [
          [
            "Excite 1",
            "a"
          ],
          [
            "Excite 2",
            "m"
          ]
        ]
      }
    ],
    "note": "依雪道與纜車同名分組，實際動線以官方雪道圖為準；Forest 1／2 於 12/13 官網顯示未開放，開放狀況以官網為準。",
    "links": [
      [
        "貓魔 Lift & Trail Guide（雪道圖）",
        "https://en.nekoma.co.jp/liftguide/"
      ]
    ],
    "maps": [
      [
        "星野貓魔北區",
        "Hoshino Resorts Nekoma Mountain Ski Resort"
      ]
    ],
    "narration": "貓魔北區朝北坡面，雪質輕細、保雪好。Forest 適合暖身，Devil 系列有寬闊的中級坡，也有通往公園的陡坡。"
  },
  {
    "kind": "list",
    "tag": "16:00–19:00 · 晚餐",
    "title": "豬苗代補給",
    "items": [
      [
        "晚餐",
        "會津醬汁豬排丼、喜多方拉麵"
      ],
      [
        "補給",
        "York Benimaru 超市買酒水零食"
      ],
      [
        "回程",
        "18:30 左右回飯店（天剛黑路面較安全）"
      ]
    ],
    "maps": [
      [
        "York Benimaru 豬苗代",
        "York Benimaru Inawashiro"
      ]
    ],
    "narration": "傍晚順路下山到豬苗代，吃拉麵或豬排丼，再去 York Benimaru 超市補給，約六點半回飯店。"
  },
  {
    "kind": "list",
    "tag": "19:00 以後",
    "title": "回飯店放鬆",
    "items": [
      [
        "泡湯",
        "館內露天風呂"
      ],
      [
        "整理",
        "行李打包，明早退房"
      ],
      [
        "確認",
        "查隔天雪道公告"
      ]
    ],
    "maps": [
      [
        "裏磐梯湖畔渡假村 五色之森",
        "Urabandai Lake Resort Goshiki no Mori"
      ]
    ],
    "narration": "回飯店繼續泡露天溫泉，整理行李，明天要退房。"
  }
];
