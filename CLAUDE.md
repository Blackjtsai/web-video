# 澎湖家族四天三夜 — 影片專案

## 👋 Hi — 開場問候

當使用者說「**Hi**」時，回覆以下內容：

```
Hi！我是你的旅遊影片助理 🎬

這個專案使用 web-video-presentation 工法，可以把旅遊行程做成：
• 網頁版 — 現場講解 / 投影，鍵盤 ↓↑ 逐步推進
• 手機版 — LINE 分享，捲動瀏覽 + 口播音頻 FAB

目前已完成的行程：
• 20251206 北海道六天五夜滑雪回憶錄（8 章 33 步，已發佈 GitHub Pages）
• 20260528 澎湖四日遊（6 章 31 步）
• 20261220 仙台五日遊（7 章 32 步）
• 20261006 北海道八日遊（10 章 42 步，已發佈 GitHub Pages）
• 新疆精選旅遊路線（純手機版，18 段語音導讀）
• 20270228 志賀高原滑雪（8 章 32 步，已發佈 GitHub Pages）
• 20270113 哈爾濱冰雪探索之旅（8 章 36 步，已發佈 GitHub Pages）
• 20261220 仙台・裏磐梯滑雪備案（8 章 36 步，已發佈 GitHub Pages）
• 20261220 仙台・裏磐梯 Plan D 最終版（8 章 35 步，使用者海報＋路線圖，已發佈 GitHub Pages）
• 20261220 仙台・米澤天元台 Plan C（8 章 34 步，米澤居中＋每日路線圖，已發佈 GitHub Pages）

要開始新行程，跟我說「美玲，幫我做 ＿＿ 的旅遊簡報」就可以了！
```

## 🙋 美玲 — 旅遊簡報助理

當使用者說「**美玲**」或提到要做旅遊簡報時，
讀取 `.claude/commands/travel.md` 並執行，並**先問使用者以下三件事**：

1. **旅遊專案名稱**（格式建議：`YYYYMMDD地點`，例如 `20260801花蓮三日遊`）
2. **素材位置**（圖片 / PDF / article.md 目前放在哪裡？預設 `./doc/`）
3. **主題風格**（偏暖色 / 冷色 / 清爽 / 活潑？或直接說「你幫我選」）

收到三個答案後，執行以下準備再進入 Phase 1：

```bash
# 建立專案資料夾結構
mkdir -p ./site/{旅遊專案名稱}/doc

# 將 doc/ 裡面的素材（圖片 / PDF）移動到專案資料夾
mv ./doc/* ./site/{旅遊專案名稱}/doc/

# 若根目錄有 article.md / script.md / outline.md，一併移入
[ -f ./article.md ] && mv ./article.md ./site/{旅遊專案名稱}/
[ -f ./script.md ]  && mv ./script.md  ./site/{旅遊專案名稱}/
[ -f ./outline.md ] && mv ./outline.md ./site/{旅遊專案名稱}/
```

之後所有作業在 `./site/{旅遊專案名稱}/` 下進行：
- `doc/`：原始素材（圖片 / PDF）
- `article.md` / `script.md` / `outline.md`：行程內容稿
- `src/`：Vite + React 簡報專案

觸發範例：
- 「美玲，幫我做花蓮的旅遊簡報」
- 「美玲，開始」

## 📋 /check — 專案存檔

當使用者說 `/check`、`/checkpoint`、「存檔」或「更新 blueprint」時，
讀取 `.claude/commands/checkpoint.md` 並執行。

## ⚡ Claude Code 開場自動檢查（每次新 session 必做）

每次在新裝置或新 session 開啟這個專案時，請**主動執行以下檢查**，
若有任何項目未就緒，立刻告知使用者需要安裝什麼：

```bash
# 1. Node.js
node --version

# 2. 澎湖專案依賴
[ -d site/20260528澎湖四日遊/src/node_modules ] && echo "✓ node_modules" || echo "✗ 需要：cd site/20260528澎湖四日遊/src && npm install"

# 3. edge-tts（音頻合成）
python3 -c "import edge_tts; print('✓ edge-tts')" 2>/dev/null || echo "✗ 需要：pip install edge-tts"

# 4. 音頻檔案是否存在
ls site/20260528澎湖四日遊/src/public/audio/coldopen/1.mp3 2>/dev/null && echo "✓ 音頻已合成" || echo "✗ 音頻缺失，需要：cd site/20260528澎湖四日遊/src && PRESENTATION_TTS=edge-tts npm run synthesize-audio"

# 5. 各旅遊專案 Phase 1 文件（article.md / script.md / outline.md）
for project in site/*/; do
  name=$(basename "$project")
  missing=""
  [ -f "${project}article.md" ] || missing="${missing} article.md"
  [ -f "${project}script.md"  ] || missing="${missing} script.md"
  [ -f "${project}outline.md" ] || missing="${missing} outline.md"
  if [ -z "$missing" ]; then
    echo "✓ ${name}：Phase 1 文件齊全"
  else
    echo "✗ ${name}：缺少${missing}（Phase 1 尚未完成）"
  fi
done
```

檢查完畢後，簡短回報結果，缺什麼就說要裝什麼，不要讓使用者自己發現。

## 專案總覽

每個行程放在 `site/<行程名稱>/`，各有自己的 `CLAUDE.md` 記錄章節、指令、主題色。

| 行程 | 狀態 | 章節 / Steps |
|---|---|---|
| [20251206北海道六天五夜滑雪](site/20251206北海道六天五夜滑雪/CLAUDE.md) | 完成（已發佈 GitHub Pages `hokkaido-ski-2025/`） | 8 章 33 步・33 段語音・事後回憶錄・實拍照片・每日 Google Maps 路線 |
| [20260528澎湖四日遊](site/20260528澎湖四日遊/CLAUDE.md) | 完成 | 6 章 31 步 |
| [20261220仙台](site/20261220仙台/CLAUDE.md) | 完成 | 7 章 32 步 |
| [20261006北海道八日遊](site/20261006北海道八日遊/blueprint.md) | 完成（已發佈 GitHub Pages） | 10 章 42 步 |
| [新疆精選旅遊路線](site/新疆精選旅遊路線/blueprint.md) | 完成（純手機版） | 18 段語音 · Google Maps |
| [20270228志賀高原滑雪](site/20270228志賀高原滑雪/blueprint.md) | 完成 | 8 章 32 步 |
| [20270228斑尾高原滑雪](site/20270228斑尾高原滑雪/blueprint.md) | 完成（網頁版＋手機版） | 6 章 12 步（網頁）・12 段語音（手機）・Wikimedia 實景照 |
| [20261220裏磐梯備案](site/20261220裏磐梯備案/CLAUDE.md) | 完成（已發佈 GitHub Pages `urabandai-planb/`） | 8 章 36 步・36 段語音・藏王沒雪 Plan B・雪票參考價・雪場特色與雪道圖 |
| [20261220米澤備案C](site/20261220米澤備案C/CLAUDE.md) | 完成（已發佈 GitHub Pages `yonezawa-planc/`） | 8 章 34 步・34 段語音・米澤居中，Day 4 北上藏王／南下裏磐梯二選一・每日路線圖（SVG 示意＋Google Maps 導航連結） |
| [20261220裏磐梯備案D](site/20261220裏磐梯備案D/CLAUDE.md) | 完成（已發佈 GitHub Pages `urabandai-pland/`） | 8 章 35 步・35 段語音・Plan D 最終決議：五色之森連住 2 晚＋郡山・使用者 AI 海報（網頁左側）・互動路線圖 |
| [20270113哈爾濱六日遊](site/20270113哈爾濱六日遊/blueprint.md) | 完成（已發佈 GitHub Pages） | 8 章 35 步・35 段語音・每日海報＋Wikimedia 實景照（已發佈 GitHub Pages `harbin/`） |

## 目錄結構

```
web-video/
├── CLAUDE.md               ← 你在這裡（通用規則）
├── .claude/commands/       # 旅遊簡報指令（/travel、/checkpoint）
└── site/
    └── <行程名稱>/
        ├── CLAUDE.md       # 該行程的章節、指令、主題色
        ├── doc/            # 原始素材（圖片 / PDF）
        ├── article.md / script.md / outline.md
        └── src/            # Vite + React + TS 專案
```

## 行為規則

**訂規範或下指令前，先給意見再動手。**

**每次提出「防範」或「避免重蹈覆轍」的規則時，必須同時：**
1. 寫進本 `CLAUDE.md`（行為規則區塊）
2. 寫進 Memory（`feedback-*.md`）

只存 Memory 不夠——Memory 可能過期或被忽略；只改 CLAUDE.md 也不完整。兩者都寫才算落地。

**修正 bug 或踩到系統性坑（與工法大局有關）時，必須同時回寫 `.claude/commands/` 對應文件。**

判斷標準：「下次做新行程時，不看這段會再踩同樣的坑嗎？」答案是就要寫。
例：iOS scroll lock 機制 → 回寫 `.claude/commands/references/MOBILE-CRAFT.md`。

使用者給規則或任務時，若有更好的做法、潛在問題、或值得確認的邊界條件，
先說出來，對齊後再執行。不要沉默地直接照做。

例外：簡單無歧義的操作（「幫我 push」、「開 dev server」）直接做即可。

**收到「doc 有新資料 / 素材 / 檔案」時，第一步必須是：**

```bash
ls ./doc/
```

列出所有檔案，確認每一個（.md / .png / .jpg / .pdf）都已搬至 `site/{專案名稱}/doc/`，
才開始處理內容。不能因為 IDE 已開啟某個檔案就假設「只有那一個」。

**新增或修改「卡片型」內容（住宿、地圖導航、PDF 下載按鈕等）時，網頁版 + 手機版 + 結尾頁三處必須同步檢查，不能改完一處就回報完成。**

每個旅遊專案都是「網頁版章節（Day*.tsx）／手機版（MobilePage.tsx）／結尾頁（SplitEnding.tsx）」三套 UI 各自維護同一份資訊，沒有共用元件強制同步，容易改了一處漏另一處而不自知。
**執行規則**：改完後列出這三個檔案逐一確認同一功能是否都有對應實作，再回報「完成」；有把握判斷「這次改動不涉及卡片內容」（例如純文字修正、CSS 調整）才可以跳過。
發現脈絡：2026-08-21 於志賀高原滑雪專案新增訂房 PDF 下載與地圖導航按鈕，只改了網頁版 Day1 + 結尾頁，手機版 MobilePage 的「地圖導航」整組區塊（8 個雪場錨點）漏掉未同步，直到使用者自己發現才補上。

**更新既有行程時，素材之間若互相衝突（例如行程圖 PNG vs 行程文字 PDF），先逐項比對、列出衝突再動手，不要直接套用。**

- 以「文字稿 / 最新版 PDF」為準；AI 生成的行程圖常是舊版或內部矛盾（住宿對不上路線、日期星期錯、航班號不同、推薦使用者不吃的食物）。
- 圖檔若與文字矛盾就不能當英雄圖用，要明說「圖已過時、待重生」並記進該行程的 CLAUDE.md / blueprint.md，不可默默沿用。
- 使用者說「我已更新檔案」時，必須重新 `ls` 並重讀，不可沿用先前讀到的內容。

發現脈絡：2026-10-02 北海道行程更新，新版 8 張 PNG 與最新版 PDF 在 Day3–5、7、8 的路線、住宿、航班都不一致，使用者後來又替換了一次圖，第二版仍與 PDF 衝突。

**結尾頁（SplitEnding）右欄一律從頂端排列（`justify-content: flex-start`），不可垂直置中。**
置中＋`overflow-y: auto` 在內容超高時，上半部會被切掉且捲不到。驗收用 `elementFromPoint` 確認按鈕真的點得到，`is_visible()` 不算。
發現脈絡：2027-01-02 北海道回憶錄的 PDF 下載按鈕發佈後看不到。

## 網址規則

**所有 web-video-presentation 專案的手機版永遠是 query string，不是路徑：**
- ❌ 錯誤：`http://localhost:517X/mobile`
- ✅ 正確：`http://localhost:517X/?layout=mobile`

這是工法本身的設計（App.tsx 用 `params.get("layout") === "mobile"` 切換），所有現在和未來的行程專案都適用。

## GitHub Pages 部署規則

**每個新行程專案發佈到 GitHub Pages 前，必須先確認 `vite.config.ts` 有 `base: process.env.VITE_BASE ?? "./"`。**

`scaffold.sh` 用的範本 `~/.claude/skills/web-video-presentation/templates/vite.config.ts` 曾經漏了這一行（2026-08-17 於志賀高原專案發現），
導致 `VITE_BASE=/web-video/{slug}/ npm run build` 時 base 沒生效，
`dist/index.html` 的 assets 路徑變成絕對根路徑 `/assets/...` 而非 `/web-video/{slug}/assets/...`，
部署到 GitHub Pages 後資源全部 404、頁面空白（本機 dev server 因為用相對路徑 `./` 不會發現這個問題，只有正式 build 才會炸）。

**檢查方式**：新專案 scaffold 完後，或準備發佈前，執行：
```bash
cd site/{project}/src
VITE_BASE=/web-video/{slug}/ npm run build
grep -o 'src="[^"]*"\|href="[^"]*"' dist/index.html
# 必須看到 /web-video/{slug}/assets/... 開頭，不能是裸 /assets/...
```
範本已於 2026-08-17 修正，但既有專案若是在修正前 scaffold 的，仍要手動檢查 `vite.config.ts` 有沒有這一行。

## 關鍵架構規則

- `narrations.ts` 的長度 = step 數 = 音頻段數（**唯一真相源**，三者必須一致）
- 每章有獨立 CSS prefix（`.co-` / `.d1-` / `.d2-` ...），禁止跨章污染
- 新增章節後要 bump `STORAGE_KEY`（在 `hooks/useStepper.ts`）
- 所有顏色、字體走 CSS token（`var(--accent)` 等），禁止寫死 hex / font name
- `ProgressBar` 必須傳 `githubUrl={null}` — 否則底部會出現連到範本作者的 GitHub 圖示

## 新增章節流程

1. 建 `src/chapters/<NN>-<id>/narrations.ts` + `<Chapter>.tsx` + `<Chapter>.css`
2. 在 `src/registry/chapters.ts` 加 import + CHAPTERS 項目
3. `npx tsc --noEmit` 確認零錯誤
4. `npm run extract-narrations` 更新 audio-segments.json
5. `PRESENTATION_TTS=edge-tts npm run synthesize-audio` 合成新段音頻
6. Bump `STORAGE_KEY`（v5 → v6）

## TTS 音頻合成

```bash
pip install edge-tts
PRESENTATION_TTS=edge-tts npm run synthesize-audio
```

- 聲音：`zh-TW-HsiaoChenNeural`（台灣中文女聲）
- Provider 檔：`src/scripts/tts-providers/edge-tts.sh`
