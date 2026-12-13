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
    "name": "2nd House（暫定）",
    "en": "2nd House Urabandai",
    "q": "2nd House Kitashiobara Hibara Kenga-mine 1093-275",
    "note": "連住第 2 晚・退房 06:00–10:00",
    "meal": null
  }
};

export const steps: Step[] = [
  {
    "kind": "list",
    "tag": "今日雪場二選一",
    "title": "09:00–15:45 全日滑雪",
    "items": [
      [
        "A",
        "續滑 Grandeco"
      ],
      [
        "B",
        "星野貓魔北區（車程約 10 分）"
      ],
      [
        "原則",
        "依前一日雪況與旅伴程度決定"
      ]
    ],
    "maps": [
      [
        "Grandeco Snow Resort",
        "Grandeco Snow Resort Urabandai"
      ],
      [
        "星野貓魔北區",
        "Hoshino Resorts Nekoma Mountain Ski Resort"
      ]
    ],
    "narration": "Day 3，十二月二十二日。看前一天雪況，續滑 Grandeco，或改去車程十分鐘的星野貓魔北區。"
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
    "narration": "Grandeco 雪道從十度的森林緩坡，到三十三度的 Fall Line 都有。Main Street 長兩公里半，初級也能滑；粉雪區是東北屈指的名場，View 雪道還能眺望磐梯山和檜原湖。纜車是一座纜車加三座四人吊椅，十二月十三日只有纜車和第二座吊椅在跑，要看接下來的降雪。"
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
    "narration": "星野貓魔北區朝北，雪質輕細又保雪，視野望向磐梯山和檜原湖。官網十二月十三日的資訊是北區開放四座纜車，Friendly Cat Express 適合新手，Deep 區旺季是粉雪保證區。南區原訂十二日開，延到十八日，實際以官網為準。"
  },
  {
    "kind": "stat",
    "tag": "導航提醒",
    "big": "北區",
    "title": "ネコマ マウンテン 北エリア",
    "sub": "貓魔山南區（原 Alts 磐梯）積雪不足未開放",
    "maps": [
      [
        "星野貓魔北區",
        "Hoshino Resorts Nekoma Mountain Ski Resort"
      ]
    ],
    "narration": "提醒：貓魔山南區因積雪不足沒開，導航要設定「ネコマ マウンテン 北エリア」。"
  },
  {
    "kind": "list",
    "tag": "16:30–20:30",
    "title": "還雪具・豬苗代晚餐",
    "items": [
      [
        "16:30",
        "歸還雪具"
      ],
      [
        "晚餐",
        "會津醬汁豬排丼"
      ],
      [
        "或",
        "喜多方拉麵・燒肉"
      ]
    ],
    "narration": "下午四點半還雪具，到豬苗代吃會津醬汁豬排丼、喜多方拉麵或燒肉，補回兩天的體力。"
  },
  {
    "kind": "cards",
    "tag": "21:00 後",
    "title": "睡前三件事",
    "cards": [
      [
        "📱",
        "查雪場開放公告",
        "貓魔南區若已開，明天可排入第三日"
      ],
      [
        "🧳",
        "整理行李",
        "明早退房，行李全上車"
      ],
      [
        "🏨",
        "換宿郡山",
        "明晚住郡山康福特酒店"
      ]
    ],
    "narration": "睡前確認雪場開放公告，貓魔南區如果開了，明天可以排進第三天滑行。整理行李，明天退房換住郡山。"
  }
];
