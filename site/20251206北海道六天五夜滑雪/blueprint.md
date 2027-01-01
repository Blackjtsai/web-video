# 系統藍圖 — 20251206北海道六天五夜滑雪
> 最後更新：2027-01-01

```mermaid
graph LR
  D[chapters/NN/data.ts] --> V[DayView 網頁版]
  D --> M[MobilePage 手機版]
  D --> E[SplitEnding 結尾頁]
  D --> N[narrations.ts] --> A[public/audio]
```

## 章節
| id | Steps |
|---|---|
| coldopen | 3 |
| day1 | 3 |
| day2–day5 | 各 5 |
| day6 | 4 |
| recap | 3 |

共 33 步。

## 與其他專案不同
- 章節不各自寫 tsx/css：共用 `components/DayView.tsx`（prefix `.dv-`），手機版 `.mt-`。
- 每日整日路線由 `meta.route` 經 `registry/trip.ts` 的 `routeUrl` 產生（改路線只改 data.ts）。中間停靠點維持 3 個以內（手機瀏覽器版 Maps 的限制）。
- 改內容：改 data.ts 的同時，同步改 narrations.ts（索引對應）。

## 特殊 hack
- 燈箱 portal 到 body，根節點帶 `data-no-advance`，避免點擊冒泡推進簡報。
- STORAGE_KEY = "hokkaido2025-cursor-v1"。主題 midnight-ice。
- TTS：edge-tts / zh-TW-HsiaoChenNeural。

## 路線圖
`components/RouteMap.tsx`（prefix `.rm`，沿用米澤備案C版型）：日期分頁＋道路折線 SVG＋Google Maps 按鈕；折線在 `registry/routeGeo.ts`（OSRM 抓一次後寫死）。改停靠點要同步補 `GEO_PLACES`／`GEO_LEGS`／`SHORT`。`images/map.jpg` 是 AI 海報（僅示意），`images/cover.jpg` 是封面。

## 日期導航
`components/DateNav.tsx`（prefix `.dn`）：點日期直接開當日 Google Maps 路線，只用在網頁版右欄與結尾頁；手機版改用頂端固定日期列（`.mt-jump`，點了跳到當日路線區塊）。Day 6 路線不含租車行（位置未確認）。

## PDF 下載
`python3 scripts/make-pdf.py` 由各章 data.ts 產出 `public/2025北海道滑雪回憶錄.pdf`（改行程後要重跑）；下載按鈕在手機版頁尾與結尾頁。
