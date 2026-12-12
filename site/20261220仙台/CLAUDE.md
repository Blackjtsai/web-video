# 20261220 仙台五日遊

## 專案狀態

**已完成** — 7 章 32 步全部實作，音頻合成完畢。

| 章節 | 標題 | Steps | CSS prefix |
|---|---|---|---|
| coldopen | 開場：五位型男，東北雪季自駕 | 4 | `.co-` |
| day1 | Day 1：抵達仙台・直奔藏王 | 4 | `.d1-` |
| day2 | Day 2：藏王溫泉滑雪場・熟悉日（連住雪場旁） | 6 | `.d2-` |
| day3 | Day 3：制霸藏王大雪場・溫泉名湯 | 5 | `.d3-` |
| day4 | Day 4：告別藏王・Spring Valley 夜滑 | 5 | `.d4-` |
| day5 | Day 5：聖誕夜・採購返台 | 4 | `.d5-` |
| must-know | 出發前必知・雪地自駕攻略 | 5 | `.mk-` |

## 常用指令

```bash
cd site/20261220仙台/src
npm install
npm run dev

npx tsc --noEmit
npm run extract-narrations
PRESENTATION_TTS=edge-tts npm run synthesize-audio
```

## 版本網址

| 版本 | 網址 |
|---|---|
| 網頁版 | `http://localhost:5174/` |
| 手機版 | `http://localhost:5174/?layout=mobile` |

## 主題色：midnight-ice（深夜雪山）

- `--surface: #0d1b2a`（深夜藍）
- `--accent: #4fc3f7`（冰晶藍）
- `--text: #e8f4fd`（雪白）

## 行程要點（2026-08-16 依「2026仙台藏王滑雪行程_5人確定版.pdf」更新）

- **成員**：5 人（原 4 人）；**航班**：台灣虎航 IT254（12/20 14:35 TPE→18:45 SDJ）／ IT255（12/24 19:40 SDJ→23:00 TPE，未變動）
- **車型**：7–8 人座 4WD/AWD 休旅（Alphard/Vellfire/Delica/Noah/Voxy/Serena），5 人 5 套雪具
- **住宿（已確認，簡化為 2 個地點）**：Day1–3（12/20–23）オーベルジュ樹氷 Auberge Juhyo，連住 3 晚，**藏王溫泉現地・滑雪場旁**｜Day4（12/23–24）仙台國分町大露台酒店（未變動）
- **住宿結構大改**：不再住仙台市區（The OneFive Sendai 移除）、不再住山形市區（山形大飯店移除）。Day1 抵達仙台機場取車後**不進市區，直接開車上藏王**（約 90km・1.5h，預估 21:40–22:00 抵達，需提前確認晚到 check-in）。Day2、Day3 兩個滑雪日**都不用開車往返**——飯店就在雪場旁，早餐後直接步行到纜車站
- **晚餐/行程變動**：Day1 原「牛舌+居酒屋」市區晚餐整段移除（改為深夜抵達藏王後簡單晚餐）；Day2 晚餐改「藏王溫泉街小食堂」（原山形市區米澤牛燒肉移除）；Day3 成吉思汗烤羊肉、公共浴場维持不變；Day4 仙台牛燒肉午餐、Spring Valley 夜滑維持不變
- **雪場**（沿用 2026-08-09 版）：Eboshi 已拿掉。Day2、Day3 都在**藏王溫泉滑雪場**——Day2 熟悉（中央區、橫倉區），Day3 進階（地藏山頂、樹冰區、Long Cruise）。「2 大雪場 · 3 個滑雪日」（藏王 2 天 + Spring Valley 夜滑）

## 租車確認（2026-08-20 依 Nissan Rent-A-Car 訂單確認）

- **車型**：NISSAN SERENA (W4)，4WD + 無釘雪胎，ETC 卡
- **取車**：12/20 20:00・仙台機場店｜**還車**：12/24 18:00・仙台機場店
- **總費用**：¥83,424（基本 ¥59,040 + 四驅 ¥6,000 + 任選附加 ¥800 + 保險 ¥10,000 + 消費稅 ¥7,584）
- 已同步更新網頁版 Day1（取車流程、車型卡片、機場取車路線示意圖、地址電話）與 must-know（費用明細）
- 地址：宮城縣名取市下增田字小沼28-1（電話 022-383-2823）；租車櫃檯在航廈 1F 到達大廳，辦手續後搭免費接駁車約 5 分鐘到實際營業所
- **注意：手機版 MobilePage.tsx 是獨立內容副本，不會自動跟網頁版章節同步**，此次已一併手動校正（機場取車卡片、must-know 租車卡片），並在取車卡片加上訂單 PDF 下載鈕（`public/docs/仙台租車訂單.pdf`）與 Google 地圖按鈕。之後改網頁版行程細節，務必同步檢查 MobilePage.tsx 有無對應內容要改

## 租借裝備・路線攻略（2026-08-23）

Day2 新增第 3 步「租借裝備・上山下山路線攻略」，內容來自 5 張使用者提供的資訊圖（租借店家列表+街區地圖、上山路線 A/B、回程路線 ①/②），圖檔存於 `src/public/images/spots/zao-*.png`。網頁版用 `TrailMap` 元件做縮圖+lightbox；手機版 `mp-c-d2-routes` 卡片全寬堆疊顯示。因插入新步驟，Day2 步數 5→6，`useStepper.ts` STORAGE_KEY 已 bump 為 v3；`MobilePage.tsx` 的 SEGMENTS／CHAPTER_GROUPS 索引已同步位移。

## 素材備注

左側 split-left 圖片（day1~5.jpg）已放入 `src/public/images/`，
原 outline 標記「缺少」為舊記錄，實際已補齊。

## 雪況・即時資訊連結（2026-12-12）

必知章第 4 步（滑雪場資訊）新增 3 個外連：藏王溫泉 Weathernews 專屬頁（spot/33501）、Weathernews 全日本雪況地圖（search_map.html，不帶座標）、藏王索道協會 YouTube 頻道。網頁版 `MustKnow.tsx`／手機版 `MobilePage.tsx`（mp-c-mk-ski 卡）／結尾頁 `SplitEnding.tsx`（「雪況・即時資訊」區塊）三處同步，口播稿未動、音頻不需重合成。注意：使用者原給的 search_map 網址帶 glat/glon 指向苗場附近而非藏王，已改為不帶座標。
