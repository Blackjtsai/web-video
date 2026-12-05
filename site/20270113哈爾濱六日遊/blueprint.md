# 系統藍圖 — 20270113哈爾濱六日遊
> 最後更新：2026-12-05（checkpoint）

**一致性**：narrations 35 = audio-segments.json 35 = mp3 35（皆非空）= SEGMENTS 35（由 steps.length 自動算）。

2 人・−20°C 冰城探險・2027/01/13–01/18・哈爾濱＋北京 6 天 5 夜。
素材：`doc/` 規劃書 PDF＋每日圖 0113–0118.png（已與文字稿逐日比對，無衝突）。

## 章節登錄
| NN | id | prefix | Steps | 簡述 |
|----|----|--------|-------|------|
| 01 | coldopen | .co- | 4 | 封面／航班／路線／極寒預告 |
| 02 | day1 | .d1- | 5 | 台北→北京→哈爾濱・瀾亭水匯洗浴過夜 |
| 03 | day2 | .d2- | 5 | 換亞朵・中央大街・聖索菲亞・冰雪大世界 |
| 04 | day3 | .d3- | 4 | 伏爾加莊園專車一日遊 |
| 05 | day4 | .d4- | 5 | 亞布力滑雪（高鐵當日來回） |
| 06 | day5 | .d5- | 4 | 早市採買・高鐵回北京・機場華美達 |
| 07 | day6 | .d6- | 3 | 北京→桃園 |
| 08 | must-know | .mk- | 5 | 12/30 搶票・1/05 預約・證件・裝備・伴手禮 |

總步數：**35**（= narrations 段數 = mp3 數量）。

## 關鍵檔案（相對 src/）
| 檔案 | 內容 |
|---|---|
| src/chapters/*/data.ts | **步驟資料單一來源**（網頁版＋手機版共用；改行程只改這裡＋narrations.ts） |
| src/registry/trip.ts | Step 型別（hero/route/list/stat/cards） |
| src/registry/credits.ts | Wikimedia 圖片授權標示 |
| src/App.tsx | SPLIT_IMAGES（dayN＝每日海報 contain；day2 step3＝冰雪節冰雕照） |
| src/components/MobilePage.tsx | 由各章 data 渲染；SEGMENTS 由 steps 長度自動算 |
| src/components/SplitEnding.tsx | PDF／住宿／MAPS（手機版共用 MAPS、PDF_FILE） |
| src/hooks/useStepper.ts | STORAGE_KEY = harbin-cursor-v1 |
| public/哈爾濱北京冰雪旅遊規劃書.pdf | 下載用，**僅原 PDF 前 2 頁**（已去除第 3 頁訂單金額／退訂清單）；完整版只留本機 doc/，不進 git |

## 主題（harbin-ice）
--surface #0a1830・--accent #7fd8ff（冰藍）・--hot #ff5a4d（紅點綴）。

## 圖片
- 每日海報：doc/0113–0118.png → images/dayN.jpg、images-mobile/dayN.jpg
- 首頁海報：doc/哈爾濱冰雪探索之旅.png → images/hero.jpg（網頁版開場 step 0 左圖、手機版 hero）
- 旅遊地圖：doc/旅遊地圖.png（v2，修正莊園不在高鐵沿線；v1 留底為 旅遊地圖_v1.png）→ images/map.jpg。網頁版放開場 step 2（左圖右清單）、手機版開場區卡片＋燈箱（ImageLightbox，portal 到 body）
- 實景照（Wikimedia Commons）：cover＝中央大街（CC BY-SA 4.0, SmallSonMarex）、iceworld＝冰雪節冰雕（CC0, Garosio33）；授權標示在 credits.ts，網頁版左下角與手機版頁尾顯示

## 待辦／注意
- 住宿採亞朵（規劃書為準；比較表的新巴黎已淘汰）
- 高鐵車次、包車、冰雪大世界門票尚未訂 → 簡報寫「建議車次」
- 已發佈 GitHub Pages：https://blackjtsai.github.io/web-video/harbin/（slug `harbin`，deploy.yml＋首頁卡片已接）
- 意見回饋 FAB 未加（尚無 Formspree 端點）

## 特殊 hack
- `ColdOpen.css`：step 0（首頁海報）、step 2（地圖）用 `.co-stage > .co-hero--poster / .co-list.co-hero--poster { position:absolute }`，需高特異性才蓋得過 `.co-stage > *:not(.co-bg){position:relative}`
- `SplitLayout.tsx` 的 `poster` 模式：contain＋模糊底（每日海報不裁切）
- 手機版地圖燈箱：`ImageLightbox` createPortal 到 body，已用 elementFromPoint 驗證蓋滿
- 已移除 scaffold 的 `01-example`；章節不自帶背景圖，故未加 split.css 修正

## TTS
edge-tts / zh-TW-HsiaoChenNeural，35／35 已合成。
注意：edge-tts 舊版會 403 並產出 0B 的 mp3（腳本仍印成功檔案），需 `pip install -U edge-tts`，並刪掉 0B 檔重跑。
