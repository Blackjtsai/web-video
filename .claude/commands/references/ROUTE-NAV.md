---
description: ROUTE-NAV — 固定日期列＋每日路線區塊＋PDF 下載的標準規格
---

# ROUTE-NAV — 行程導航固定模式

2026 年起的新行程一律套用（舊行程不回頭改）。首次實作：`site/20251206北海道六天五夜滑雪/`。

## 固定內容

| 項目 | 手機版 | 網頁版 | 結尾頁 |
|---|---|---|---|
| 頂端固定日期列（日期＋Day，點了跳當天） | ✓ | — | — |
| 每日路線區塊（道路折線圖、編號停靠點、Google Maps 按鈕） | 每天開頭 | 「路線圖」按鈕開啟 | ✓ |
| PDF 下載 | 頁尾 | — | ✓ |

手機版首圖下**不要**再放「點日期直接開 Google Maps」的按鈕組：和固定列長得像、行為不同（使用者已要求移除）。

## 範本（`templates/route-nav/`）

| 檔案 | 放到專案 | 用法 |
|---|---|---|
| `DayJumpBar.tsx`／`.css` | `src/components/` | `<DayJumpBar days={[{id:"day1",date:"12/06",label:"Day 1"}]} />`，當天區塊 `id="mp-s-day1"` |
| `RouteMap.tsx`／`.css` | `src/components/` | 單日 `days={[day]}`；總覽傳全部天數（自動出分頁） |
| `fetch-route-geo.py` | `scripts/` | 由 `route-plan.json` 產 `src/registry/routeGeo.ts` |

`tokens.css` 要有 `--hot`。PDF 產生器參考首次實作的 `src/scripts/make-pdf.py`（依該專案資料結構改寫），PDF 不放金額與個資。

## 例外

- **行前規劃沒有照片 GPS**：座標用地點搜尋取得，畫完逐站核對位置；查不到的站不要猜，列給使用者。
- **火車／船路段**：列在 `route-plan.json` 的 `straight`，並在 CSS 改虛線、說明非開車。Google Maps 按鈕不要給開車路線。
- **沒有移動的日子**：不顯示路線區塊。
- **中間停靠點最多 3 個**（手機瀏覽器版 Google Maps 限制）。
- 位置未確認的地點（例如不知道哪家租車行）不放進路線，畫面上也不要露出「未確認」字樣。

## 驗收

- [ ] 圖片已壓縮，且 `<img>` 帶 `width`／`height`（否則延遲載入時日期列跳轉會停錯位置）
- [ ] **全新開頁**（照片未快取、未預先載入）點每一顆日期鈕，當天標題停在固定列正下方
- [ ] 320px 寬度下日期列不溢出
- [ ] 每個 Google Maps 按鈕實際點開看路線合理
- [ ] PDF 按鈕用 `elementFromPoint` 確認點得到（`is_visible()` 不算），且下載成功
