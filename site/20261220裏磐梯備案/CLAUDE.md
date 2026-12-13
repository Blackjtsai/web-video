# 20261220 仙台・裏磐梯滑雪備案（藏王沒雪的 Plan B）

## 專案狀態
**已完成並發佈 GitHub Pages**（`/web-video/urabandai-planb/`）— 8 章 35 步、35 段口播（edge-tts）、網頁版＋手機版；首頁卡片已加。對外 PDF 為去敏版（`src/public/仙台裏磐梯滑雪備案行程_對外版.pdf`）。
主案：`site/20261220仙台`（藏王連住）。素材：`doc/2026仙台裏磐梯滑雪五天四夜備案行程_v2.pdf`（最新；v1 舊版保留）（含確認碼／PIN／金額，**不得公開**）。

| 章節 | 標題 | Steps | CSS prefix |
|---|---|---|---|
| coldopen | 開場：備案路線、航班租車 | 3 | `.co-` |
| plan-b | 為何啟動備案・決策節點・住宿 A/B | 3 | `.pb-` |
| day1 | 桃園 → 仙台機場 → 名取 | 4 | `.d1-` |
| day2 | 名取 → 裏磐梯 Grandeco | 5 | `.d2-` |
| day3 | 裏磐梯 Day 2（雪場二選一＋Grandeco／貓魔北區特色與雪道圖） | 6 | `.d3-` |
| day4 | 機動日（藏王 A／五色沼 B）→ 國分町 | 5 | `.d4-` |
| day5 | 採買 → 仙台港 Outlet → 返台 | 4 | `.d5-` |
| must-know | 車輛證件・山路・貓魔導航・雪票參考價・啟動時間軸 | 5 | `.mk-` |

## 常用指令
```bash
cd site/20261220裏磐梯備案/src
npm run dev            # port 5181
npx tsc -b
npm run extract-narrations
PRESENTATION_TTS=edge-tts npm run synthesize-audio
```
網頁版 `http://localhost:5181/`｜手機版 `http://localhost:5181/?layout=mobile`

## 主題色：urabandai-lake（磐梯森林夜＋五色沼湖水藍綠）
`--surface #0a1f1c`｜`--accent #5fe0c8`｜`--hot #ffb454`（琥珀提醒）。與主案 midnight-ice 區隔。

## 資料架構
沿用哈爾濱專案的資料驅動做法：各章 `data.ts` 是網頁版與手機版共用的單一來源；`narrations.ts` 長度＝步數＝音頻段數。章節 TSX／CSS 由腳本依步驟 kind 產生，改內容請改 `data.ts` 與 `narrations.ts`，並同步 `script.md`。

## 雪場特色與雪道圖（Day 3）
- 共用元件 `components/TrailChart.tsx`（網頁版與手機版同用，prefix `.tr-`，顏色走 `--lv-b/m/a`）；資料型別 `kind: "trail"`。
- **雪道圖是依官網公開數據重繪（名稱／坡度／長度／程度），非官方雪道圖**；官方雪道圖有著作權，不複製進公開 repo，只放外部連結（Grandeco `grandecoresort.co.jp/snow/course/`、貓魔 `en.nekoma.co.jp/liftguide/`）。
- 數據來源與查證日 2026-12-13：Grandeco 官網（9 條雪道、1 纜車＋3 四人吊椅；官網**未載明**人工造雪與頂部海拔，PDF 的「人工造雪／1,590m」未獲官網佐證，網頁版已移除「保證開滑」「人工造雪」說法；12/13 僅開山頂段 2 條路線、雪深 30 cm）；貓魔官網 Lift & Trail Guide（北區 4 座纜車開放、Excite 暫停；南區原訂 12/12 延至 12/18；全山 33 雪道）。貓魔各雪道長度官網文字未取得，只畫程度標籤、依同名纜車分組。
- 雪況每天變動；12/19 起每天早上查官網（Grandeco 纜車專線 0241-32-2530）。12/21–23 皆為日本平日（12/23 已非國定假日，天皇誕生日自令和起為 2/23）。

## 去敏與待辦
- 網頁／手機版不含 Booking 確認碼、PIN、金額；結尾頁**不放 PDF**。
- 雪票價格為使用者提供的參考價（2026-12-13），未向官網核對；頁面標示「以官網為準」。Grandeco／貓魔網購 12/14 起開賣。
- 住宿 12/21–23 為暫定 2nd House；12/16 決定後要更新 plan-b、day2–4、SplitEnding。
- 圖片皆 Wikimedia（Day 3 另有 grandeco.jpg／nekoma.jpg）（授權標示在 `registry/credits.ts`）。Day2 Grandeco 原圖僅 640×480，解析度偏低。
- 發佈：slug `urabandai-planb`，已驗證 `VITE_BASE=/web-video/urabandai-planb/ npm run build` 資源路徑；內部 PDF（v1–v4／含確認碼）在 `doc/` 且 `.gitignore` 擋住，永不 commit。
