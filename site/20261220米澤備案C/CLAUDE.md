# 20261220米澤備案C — 仙台・米澤天元台 Plan C

**狀態**：8 章 34 步、34 段口播（edge-tts）、網頁版＋手機版；每日路線圖（SVG 示意＋Google Maps 連結）。發佈：GitHub Pages `/web-video/yonezawa-planc/`。

## 指令
```bash
cd src && npm run dev            # http://localhost:5182/ ；手機版 /?layout=mobile
npx tsc -b
VITE_BASE=/web-video/yonezawa-planc/ npm run build
```
## 章節
| id | 內容 | 步數 | CSS |
|---|---|---|---|
| coldopen | 開場 | 3 | `.co-` |
| plan-c | 米澤居中策略 | 3 | `.pc-` |
| day1–day3 | 名取／天元台 Day 1／Day 2 | 4/5/4 | `.d1-`…`.d3-` |
| day4 | C-1 北上藏王／C-2 南下裏磐梯 | 6 | `.d4-` |
| day5 | 仙台牛舌・Outlet・返台 | 4 | `.d5-` |
| must-know | 出發前必知 | 5 | `.mk-` |

## 規則
- `narrations.ts` 長度＝步數＝音頻段數；改字後刪對應 mp3 再增量合成
- 卡片內容（住宿／地圖／雪況連結）網頁 Day*.tsx／MobilePage／SplitEnding 三處同步
- 公開 repo：不放訂單編號、PIN、金額、取消條件、個人電話；`doc/*.pdf` 已 gitignore
- 路線圖是示意圖（OSM 道路形狀），不得截 Google Maps 圖；導航用 `maps/dir/?api=1` 連結
- 雪況數字以官網為準（天元台 winter.tengendai.jp；12/14 查證）
