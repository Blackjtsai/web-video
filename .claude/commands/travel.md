---
description: 旅遊簡報完整工作流程（美玲觸發）：Phase 1 讀素材 → Phase 2 網頁版 → Phase 3 手機版 → Phase 4 TTS → Phase 5 交付
---

# Travel Presentation Skill

使用 **web-video-presentation** 做旅遊簡報，產出兩種版本：

| 版本 | 網址參數 | 用途 |
|---|---|---|
| 網頁版＋口播 | 無參數 或 `?layout=split` | 現場講解、投影、LINE 分享大螢幕 |
| 手機版＋口播 | `?layout=mobile` | LINE 分享、手機隨時查閱 |

---

## 起手方式

> 把素材放入根目錄 `./doc/`，呼叫「**美玲**」，她會問完三個問題後自動整理好再開始。

### 素材暫存（使用者放這裡）
```
./doc/
├── *.jpg / *.png    ← 旅遊圖片（封面 + 每日）
└── *.pdf            ← 行程手冊（可選，供手機版下載）
```

### 美玲問完後自動搬移（作業起點）
```
./site/{project}/
├── doc/             ← 從 ./doc/* 搬入
├── article.md       ← 若根目錄有則搬入
└── src/             ← scaffold 產出的 Vite 專案
```
`doc/` 優先讀 `article.md`；若無則從 PDF 提取；若 PDF 無法讀取請手動提供文字。  
**Phase 1 開始時，工作目錄為 `./site/{project}/`**。

---

## 工作流程

```
Phase 1   讀取素材（doc/ → article.md → trip.json）
  ▼
[Checkpoint 1]  確認行程結構、圖片對應、天數
  ▼
Phase 2   脚手架 + 網頁版簡報（web-video-presentation）
  2.1  scaffold 建立 presentation/
  2.2  複製圖片 → public/images/
  2.3  實作各章節（coldopen / day1 / ... / must-know）
  2.4  設定 SPLIT_IMAGES + 網頁版修正（split.css）
  2.5  SplitEnding 結尾資源面板（PDF + 民宿 + 地圖）
  ▼
[Checkpoint 2]  網頁版全章驗收（視覺氣質 / 節奏 / split.css 衝突）
  ▼
Phase 3   手機版（MobilePage 組件）
  3.1  MobilePage.tsx — 全部行程卡片 + MapBtn + FAB
  3.2  MobilePage.css — mp- prefix 樣式
  3.3  PDF 下載按鈕 + 日期文字（頁底）
  3.4  LINE 偵測（自動跳出 + banner 備案）
  3.5  意見回饋 FAB（Formspree，行程確認前使用）
  ▼
[Checkpoint Audio]  是否合成口播音頻？
  ▼
Phase 4   音頻合成（edge-tts）
  ▼
Phase 5   交付
```

---

## Phase 1 — 讀取素材

### 1.1 掃描 doc/
- 依圖片內容辨識：封面 / Day 1 / Day 2 / ...
- 記錄原始檔名 → 語意名稱（cover.jpg / day1.jpg / day2.jpg ...）

### 1.2 產出 trip.json
```json
{
  "id": "YYYYMMDD-地點",
  "title": "旅遊主標題",
  "subtitle": "副標題（如「帶著寶寶的家族行」）",
  "duration": "X天X夜",
  "members": "X人",
  "coverImage": "cover.jpg",
  "days": [
    {
      "id": "day1",
      "label": "Day 1",
      "date": "日期（星期）",
      "image": "day1.jpg",
      "activities": ["✈️ 航班 12:10 → 13:10", "🏠 民宿名稱"]
    }
  ],
  "mustKnow": ["身分證", "暈船藥"],
  "souvenirs": ["黑糖糕", "小管一夜干"]
}
```

---

## Phase 2 — 脚手架 + 網頁版簡報

### 2.1 脚手架
```bash
bash ~/.claude/skills/web-video-presentation/scripts/scaffold.sh \
  ./site/{project}/src \
  --theme=sunset-zine        # 或其他主題，旅遊建議搭配暖色系

# 刪掉範例章節
rm -rf site/{project}/src/src/chapters/01-example
# 並在 registry/chapters.ts 移除 EXAMPLE_CHAPTER import 與陣列項
```

**scaffold 完成後立刻補 index.html（必做，scaffold 不會自動加）：**

```html
<!doctype html>
<html lang="zh-TW">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{旅遊名稱}</title>
    <!-- OG / LINE 預覽卡（必填，否則 LINE 分享無圖無描述） -->
    <meta name="description" content="{一句話描述，例如：五條精選路線・12天深度自駕}" />
    <meta property="og:type"        content="website" />
    <meta property="og:title"       content="{旅遊名稱}" />
    <meta property="og:description" content="{一句話描述}" />
    <meta property="og:image"       content="https://blackjtsai.github.io/web-video/{slug}/images-mobile/{橫幅圖檔名}.jpg" />
    <meta property="og:image:width" content="{實際寬度}" />
    <meta property="og:image:height"content="{實際高度}" />
    <meta property="og:url"         content="https://blackjtsai.github.io/web-video/{slug}/?layout=mobile" />
    <meta name="twitter:card"       content="summary_large_image" />
    <script>history.scrollRestoration = "manual";</script>
    <script>
      (function () {
        if (navigator.userAgent.indexOf('Line/') > -1) {
          var href = location.href;
          if (href.indexOf('openExternalBrowser') === -1)
            location.replace(href + (href.indexOf('?') > -1 ? '&' : '?') + 'openExternalBrowser=1');
        }
      })();
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

> ⚠️ 少了 LINE script → LINE 分享後收件人只能在 LINE 內建瀏覽器看，體驗差且功能受限。  
> ⚠️ 少了 OG tags → LINE / iMessage 預覽卡無圖、無標題，只顯示網址，家人不知道在點什麼。  
> ⚠️ `og:image` 必須用**橫幅圖**（寬 > 高），LINE 預覽卡才會好看。用 `sips -g pixelWidth -g pixelHeight` 確認尺寸後填入。  
> ⚠️ 少了 `scrollRestoration = "manual"` → 手機版重整後捲動位置不回頂部。

### 2.2 複製圖片
```bash
cp ./site/{project}/doc/封面圖.jpg  site/{project}/src/public/images/cover.jpg
cp ./site/{project}/doc/Day1圖.jpg  site/{project}/src/public/images/day1.jpg
# 依此類推；若有 PDF 也一起複製
cp ./site/{project}/doc/旅遊行程手冊.pdf  site/{project}/src/public/旅遊行程手冊.pdf
```

### 2.3 章節規劃建議
| 章節 | 內容 | 建議 Steps |
|---|---|---|
| coldopen | 開場：人數、行程預告 | 3–4 |
| dayN | 每日行程 | 4–6 |
| must-know | 出發前必知 + 伴手禮 | 4–6 |

### 2.4 封面圖人物不裁切（portrait 圖）
在 `coldopen` Step 0 加模糊背景層：
```tsx
<img className="co-hero-bg"  src={`${import.meta.env.BASE_URL}images/cover.jpg`} aria-hidden />
<img className="co-hero-img" src={`${import.meta.env.BASE_URL}images/cover.jpg`} alt="封面" />
```
```css
.co-hero-bg  { position: absolute; inset: -40px; width: calc(100% + 80px); height: calc(100% + 80px); object-fit: cover; filter: blur(32px) brightness(0.5); }
.co-hero-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
```

### 2.5 設定 SPLIT_IMAGES（App.tsx）
```ts
const base = import.meta.env.BASE_URL;
const SPLIT_IMAGES: Record<string, string> = {
  day1: `${base}images/day1.jpg`,
  day2: `${base}images/day2.jpg`,
  day3: `${base}images/day3.jpg`,
  day4: `${base}images/day4.jpg`,
};
```
> coldopen / must-know 不設圖片 → 顯示完整章節畫面  
> ⚠️ 路徑必須加 `import.meta.env.BASE_URL`，與手機版圖片路徑規則一致

> ⚠️ `.se-right` 不可用 `align-items/justify-content: center` 垂直置中：內容超高時上半部（常是 PDF 按鈕）被切掉且捲不到。
> 改從頂端排列，並用 `elementFromPoint` 驗證按鈕點得到（`is_visible()` 抓不到被切掉的元素）。

### 2.6 網頁版衝突修正（split.css）
章節若有自帶背景圖，在右側 960px 面板會重複，需隱藏：
```css
/* 範例：Day1 煙火章節 */
.split-right .d1-fw-bg    { display: none !important; }
.split-right .d1-fireworks { background: rgba(26,56,88,0.96); }
```
> 每個章節在 `?layout=split` 下測試一遍；有重複圖或寬度爆版就在 `split.css` 加修正

### 2.7 SplitEnding 結尾資源面板
最後一步按 `↓` 彈出 SplitEnding，左半封面 + END，右半資源面板：

```
左半（960px）                   右半（960px）
┌──────────────────────────┐  ┌──────────────────────────┐
│  [封面圖暗色遮罩]           │  │  行程手冊                  │
│                            │  │  [下載 PDF 按鈕]           │
│      END                   │  │                            │
│   旅遊，我們來了。          │  │  住宿聯絡                  │
│   2026 · 05 · 28 — 31     │  │  民宿名稱  📞 電話          │
│                            │  │                            │
│                            │  │  地圖導航                  │
│                            │  │  [景點 pill] [景點 pill]   │
└──────────────────────────┘  └──────────────────────────┘
```

**SplitEnding.tsx 架構**（三塊：PDF、民宿聯絡、地圖連結）：
```tsx
const MAPS = [
  { label: "民宿名稱",   q: "民宿全名 + 地址" },
  { label: "集合地點",   q: "船公司/景點 + 地址" },
  // ...全部景點
];

export function SplitEnding({ baseUrl }: Props) {
  return (
    <div className="se-root">
      <div className="se-left">
        <img className="se-bg" src={`${baseUrl}images/cover.jpg`} alt="" />
        <div className="se-overlay" />
        <div className="se-left-content">
          <div className="se-end-tag">END</div>
          <div className="se-end-title">旅遊地點，我們來了。</div>
          <div className="se-end-date">日期範圍</div>
        </div>
      </div>
      <div className="se-right">
        <div className="se-right-content">
          {/* PDF 下載 */}
          <div className="se-block">
            <div className="se-block-label">行程手冊</div>
            <a className="se-pdf-btn" href={`${baseUrl}旅遊行程手冊.pdf`} download>
              <svg>...</svg> 下載行程手冊 PDF
            </a>
          </div>
          {/* 民宿 */}
          <div className="se-block">
            <div className="se-block-label">住宿聯絡</div>
            <div className="se-hotel-card">
              <div className="se-hotel-name">民宿名稱</div>
              <div className="se-hotel-phone">📞 電話</div>
            </div>
          </div>
          {/* 地圖 */}
          <div className="se-block">
            <div className="se-block-label">地圖導航</div>
            <div className="se-maps">
              {MAPS.map(m => <MapLink key={m.label} href={...} label={m.label} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

## Phase 3 — 手機版

詳細組件規範見 [`.claude/commands/references/MOBILE-CRAFT.md`](references/MOBILE-CRAFT.md)。

**固定模式（必做）**：頂端固定日期列、每日路線區塊（含 Google Maps 按鈕）、PDF 下載，規格與可複製範本見 [`references/ROUTE-NAV.md`](references/ROUTE-NAV.md)。

### App.tsx 整合
```tsx
// App 最外層 early return（不能在 Presentation() 內）
if (isMobileMode) {
  return <MobilePage baseUrl={import.meta.env.BASE_URL} />;
}
```

### MobilePage 放置
```
src/components/
├── MobilePage.tsx   ← 主頁面 + MobileAudioFab（同一檔案）
└── MobilePage.css   ← 所有樣式（mp- prefix）
```

### 捲動修正（必做）
`base.css` 預設把 `html, body, #root` 設為 `overflow: hidden`，手機版需覆蓋：
```tsx
useEffect(() => {
  const root = document.getElementById("root");
  if (!root) return;
  root.style.overflowY = "auto";
  root.style.overflowX = "hidden";
  root.style.height    = "100dvh";
  root.scrollTop = 0;
  return () => { root.style.overflowY = ""; root.style.overflowX = ""; root.style.height = ""; };
}, []);
```
```html
<!-- index.html <head> 最前面 -->
<script>history.scrollRestoration = "manual";</script>
```

### Hero 封面（等比例，無漸層遮罩）

封面圖以自然比例顯示（不裁切），文字區塊跟在圖片下方。

```tsx
<div id="mp-s-hero" className="mp-hero">
  <img className="mp-hero-img" src={img("cover.jpg")} alt="封面" />
  <div className="mp-hero-text">
    <div className="mp-hero-sub">副標</div>
    <div className="mp-hero-title">主標</div>
    <div className="mp-hero-badges">
      <span className="mp-badge">人數</span>
      <span className="mp-badge">天數</span>
    </div>
    <div className="mp-scroll-hint">▼ 滑動查看行程</div>
  </div>
</div>
```
```css
.mp-hero { overflow: hidden; }
.mp-hero-img { width: 100%; height: auto; display: block; }
.mp-hero-text {
  background: var(--surface); padding: 16px 20px 20px;
  display: flex; flex-direction: column; gap: 8px;
}
.mp-hero-sub   { font-size: 13px; letter-spacing: .18em; color: var(--text-mute); text-transform: uppercase; }
.mp-hero-title { font-size: clamp(28px, 7vw, 44px); font-weight: 900; color: var(--text); line-height: 1.1; }
.mp-badge {
  font-size: 12px; font-weight: 600; border-radius: 100px; padding: 3px 10px;
  background: rgba(191,68,0,0.1); border: 1px solid rgba(191,68,0,0.28); color: var(--accent);
}
.mp-scroll-hint { font-size: 12px; letter-spacing: .1em; color: var(--text-mute); opacity: 0.6; margin-top: 6px; }
```

### 每日 Section 封面（mp-day-cover，等比例）

每個 Day section 圖片自然等比例，Day tag + 日期放圖片下方淺色區塊。

```tsx
<section id="mp-s-day1" className="mp-day">
  <div className="mp-day-cover">
    <img className="mp-day-img" src={img("day1.jpg")} alt="Day 1" />
    <div className="mp-day-overlay">
      <div className="mp-day-label-row">
        <span className="mp-day-tag">Day 1</span>
        <span className="mp-day-date">日期（星期）</span>
      </div>
      <div className="mp-scroll-hint">▼ 滑動查看行程</div>
    </div>
  </div>
  {/* 行程卡片 */}
</section>
```
```css
.mp-day-cover { overflow: hidden; }
.mp-day-img   { width: 100%; height: auto; display: block; }
.mp-day-overlay {
  background: var(--surface); padding: 12px 16px 4px;
  display: flex; flex-direction: column; gap: 4px;
}
.mp-day-label-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.mp-day-tag  { font-size: 13px; font-weight: 700; background: var(--accent); color: #fff; border-radius: 6px; padding: 4px 12px; }
.mp-day-date { font-size: 14px; color: var(--text-mute); font-weight: 500; }
```

SEGMENTS 中每個 chapter 的**第一步** cardId 指向 `mp-s-dayX`（section 頂部）；
後續步驟的 cardId 指向各卡片（`mp-c-dX-slug`）。

### 每日住宿卡（Phase 3 必做）

**每個 Day section 結尾都必須加一張住宿卡**，包含飯店名、英文名、地圖按鈕、餐食標籤。

```tsx
{/* 每天 section 最後一張卡 */}
<div id="mp-c-dN-hotel" className="mp-card">
  <div className="mp-card-title mp-card-title--row">
    <span>🏨 今晚住宿</span>
    <MapBtn q="Hotel English Search Query" />
  </div>
  <div className="mp-hotel-name">中文飯店名</div>
  <div className="mp-hotel-en">Hotel English Name</div>
  <span className="mp-meal-badge mp-meal-badge--bf">🍳 附早餐</span>
</div>
```

若為**暗色卡**（`mp-card--dark`），在 card-title 加 `mp-card-title--light`，
並改用 `mp-meal-badge--bfdn-dark`（金黃色）：

```tsx
<div id="mp-c-dN-hotel" className="mp-card mp-card--dark">
  <div className="mp-card-title mp-card-title--row mp-card-title--light">
    <span>🏨 飯店名</span>
    <MapBtn q="Hotel Query" />
  </div>
  <div className="mp-hotel-en" style={{ color: "rgba(255,255,255,0.5)", marginBottom: 8 }}>English Name</div>
  <span className="mp-meal-badge mp-meal-badge--bfdn-dark">🍳🥩 附早晚餐</span>
</div>
```

**必要 CSS**（複製到 MobilePage.css）：

```css
/* ── Hotel card ── */
.mp-hotel-name {
  font-family: var(--font-display-cn, inherit);
  font-size: 18px; font-weight: 800;
  color: var(--text, #2a1a0e); margin-bottom: 2px;
}
.mp-hotel-en {
  font-size: 12px; color: var(--text-mute, #7a5a3a); margin-bottom: 8px;
}
.mp-meal-badge {
  display: inline-flex; align-items: center; gap: 4px;
  font-size: 12px; font-weight: 700; border-radius: 100px;
  padding: 4px 12px; margin-top: 2px;
}
.mp-meal-badge--bf       { background: rgba(40,140,80,0.12);    color: #1a6e3a; }
.mp-meal-badge--bfdn     { background: rgba(180,120,0,0.12);    color: #8a5c00; }
.mp-meal-badge--bfdn-dark{ background: rgba(255,200,80,0.18);   color: rgba(255,215,100,0.95); }
.mp-meal-badge--none     { background: rgba(0,0,0,0.06);        color: var(--text-mute, #7a5a3a); }
```

**餐食標籤對照：**

| 狀況 | class | 顯示 |
|---|---|---|
| 附早餐 | `mp-meal-badge--bf` | `🍳 附早餐`（綠） |
| 附早晚餐（淺色卡）| `mp-meal-badge--bfdn` | `🍳🥩 附早晚餐`（金） |
| 附早晚餐（暗色卡）| `mp-meal-badge--bfdn-dark` | 同上，適配暗底 |
| 無附早餐 | `mp-meal-badge--none` | `⭕ 無附早餐`（灰） |

> ⚠️ **MapBtn 用英文搜尋字串**（如 `"Hotel Emion Sapporo"`），不要用中文或日文地址 — Google Maps 英文搜尋最可靠。

### Section / Card 命名規則
| 元素 | id 格式 | 範例 |
|---|---|---|
| Section | `mp-s-{slug}` | `mp-s-hero`, `mp-s-day1`, `mp-s-know` |
| Card | `mp-c-{day}-{slug}` | `mp-c-d1-flight`, `mp-c-mk-docs` |

### 圖片路徑（重要）
```tsx
const img = (name: string) => `${baseUrl}images-mobile/${name}`;
// ✅ 正確：<img src={img("cover.jpg")} />
// ❌ 錯誤：<img src="/images/cover.jpg" />  ← vite base 不是 /
```
`vite.config.ts` 必須設 `base: process.env.VITE_BASE ?? "./"`.

### 手機版圖片壓縮（必做）

**手機版的所有圖片都必須有獨立的壓縮版本，放在 `public/images-mobile/`。**

原始高畫質圖放 `public/images/`（給網頁版 split-left 用），
MobilePage 的 `img()` helper 一律指向 `images-mobile/`。

**壓縮標準：** quality 75 輸出；任一邊 > 1400px 則同時 resize 到 max 1400px

```bash
mkdir -p src/public/images-mobile
for f in src/public/images/*.jpg; do
  name=$(basename "$f")
  out="src/public/images-mobile/$name"
  sips -Z 1400 -s format jpeg -s formatOptions 75 "$f" --out "$out"
  # 若壓縮後反而比原圖大，保留原圖
  orig=$(stat -f%z "$f"); new=$(stat -f%z "$out")
  [ "$new" -gt "$orig" ] && cp "$f" "$out" && echo "⚠️ $name 壓縮後更大，保留原圖"
done
```

**檢查時機：** Phase 3 開始時先確認圖片尺寸，再執行壓縮：

```bash
for f in src/public/images/*.jpg; do
  dims=$(sips -g pixelWidth -g pixelHeight "$f" | grep pixel | awk '{print $2}' | tr '\n' 'x' | sed 's/x$//')
  size=$(ls -lh "$f" | awk '{print $5}')
  echo "$(basename $f)  ${dims}  ${size}"
done
```

### 意見回饋 FAB（Phase 3.5，每個新專案必做）

行程手冊分享給家人前，加一個暫時性意見按鈕讓家人提建議。行程確認後可移除。

**Step 1：開新 Formspree 表單**

> 📌 請先完成這個步驟，再繼續寫程式碼。

1. 前往 [formspree.io](https://formspree.io) → 登入帳號 `blackjtsai@gmail.com`
2. 點「+ New Form」→ 名稱填 `{專案名稱}-feedback`（例如 `花蓮-feedback`）
3. 建立後複製 endpoint URL（格式：`https://formspree.io/f/xxxxxxxx`）
4. 把 endpoint 告訴我，我幫你貼進程式碼

**Step 2：程式碼實作**

收到 endpoint 後，在 `MobilePage.tsx` 加入：

```tsx
/* ── 意見回饋 Modal（行程確認前暫時性功能） ── */
function FeedbackModal({ onClose }: { onClose: () => void }) {
  const [name, setName]       = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus]   = useState<'idle'|'sending'|'success'|'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://formspree.io/f/XXXXXXXX', {  // ← 換成新端點
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, message }),
      });
      setStatus(res.ok ? 'success' : 'error');
    } catch { setStatus('error'); }
  }

  return (
    <div className="mp-fb-overlay" onClick={onClose}>
      <div className="mp-fb-sheet" onClick={e => e.stopPropagation()}>
        {status === 'success' ? (
          <div className="mp-fb-success">
            <div className="mp-fb-check">✓</div>
            <div className="mp-fb-success-title">謝謝你的意見！</div>
            <div className="mp-fb-success-sub">我們會認真參考的 🍁</div>
            <button className="mp-fb-done-btn" onClick={onClose}>關閉</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mp-fb-header">
              <div className="mp-fb-title">行程意見回饋</div>
              <button type="button" className="mp-fb-x" onClick={onClose}>✕</button>
            </div>
            <div className="mp-fb-trip-info">
              ✈️ 出發 {出發日期} · 回程 {回程日期}
            </div>
            <label className="mp-fb-label">你是誰？</label>
            <input className="mp-fb-input" type="text" placeholder="輸入你的名字"
              value={name} onChange={e => setName(e.target.value)} maxLength={20} required />
            <div className="mp-fb-counter">{name.length} / 20</div>
            <label className="mp-fb-label">你的想法</label>
            <textarea className="mp-fb-textarea" rows={4}
              placeholder="對這次行程有什麼期待或建議？"
              value={message} onChange={e => setMessage(e.target.value)} maxLength={300} required />
            <div className="mp-fb-counter">{message.length} / 300</div>
            {status === 'error' && <div className="mp-fb-error">送出失敗，請再試一次</div>}
            <button type="submit" className="mp-fb-submit" disabled={status === 'sending'}>
              {status === 'sending' ? '送出中…' : '送出意見'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
```

在 `MobilePage` 組件內加狀態與 FAB：
```tsx
const [feedbackOpen, setFeedbackOpen] = useState(false);

// FAB（放在 MobileAudioFab 前）
<button className="mp-feedback-fab" onClick={() => setFeedbackOpen(true)} aria-label="意見回饋">
  <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden>
    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
  </svg>
</button>
{feedbackOpen && <FeedbackModal onClose={() => setFeedbackOpen(false)} />}
```

FAB CSS：
```css
.mp-feedback-fab {
  position: fixed; bottom: 96px; right: 20px;
  width: 56px; height: 56px; border-radius: 50%;
  background: var(--accent); border: none; color: #fff;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 6px 20px rgba(0,0,0,0.3);
  z-index: 100; cursor: pointer; transition: transform 120ms ease;
  -webkit-tap-highlight-color: transparent;
}
.mp-feedback-fab:active { transform: scale(0.92); }
.mp-fb-counter { text-align: right; font-size: 11px; color: #b09070; margin-top: -12px; margin-bottom: 12px; }
```

完整 Modal 樣式參考 北海道 MobilePage.css 的 `.mp-fb-*` 段落。

**每週看意見：** Formspree 後台 → Submissions → Export CSV → 貼給 Claude Desktop 分析。

---

### PDF 下載按鈕（頁尾）
```tsx
<div className="mp-footer">旅遊地點，我們來了。</div>

<div className="mp-pdf-section">
  <a href={`${baseUrl}旅遊行程手冊.pdf`} download className="mp-pdf-btn">
    <svg>...</svg>
    下載行程手冊 PDF
  </a>
  <div className="mp-pdf-date">2026 / 05 / 28 ~ 2026 / 05 / 31</div>
</div>
```
```css
.mp-root { padding-bottom: 0; }  /* ⚠️ 必須為 0，底部留白由最後元素自己管 */
.mp-pdf-section { padding: 20px 16px 0; display: flex; flex-direction: column; align-items: center; gap: 16px; }
.mp-pdf-date { font-size: 12px; color: var(--text-mute); letter-spacing: 0.12em;
               padding-bottom: calc(30px + env(safe-area-inset-bottom)); }
```
> ⚠️ `.mp-root` 的 `padding-bottom` 必須設為 `0`，否則底部會多出大段空白。

---

## Phase 4 — 音頻合成

### SEGMENTS 陣列（唯一真相源，在 MobilePage.tsx 頂部）
```ts
const SEGMENTS = [
  // 每段對應：{ id: 章節id, step: 第幾步(1-based), cardId: 頁面元素id }
  { id: "coldopen", step: 1, cardId: "mp-s-hero" },
  { id: "day1",     step: 1, cardId: "mp-c-d1-flight" },
  // ...
];
```
播放時自動 `scrollIntoView` 到 `cardId` 對應元素。

### 合成指令
```bash
pip install edge-tts   # 第一次
PRESENTATION_TTS=edge-tts npm run synthesize-audio   # 增量合成
```
語音：`zh-TW-HsiaoChenNeural`（台灣中文女聲）

### ⚠️ edge-tts 403 → 產出 0B 的 mp3（2026-12-02 哈爾濱專案踩到）

舊版 edge-tts 會被 Microsoft 端拒絕（`WSServerHandshakeError 403`），但 `synthesize-audio.sh` 仍會建立**空的 0B mp3**，
下次執行又因「檔案已存在」而跳過，造成整批靜音。處理方式：
```bash
pip install -U edge-tts                                  # 先升級
rtk proxy find public/audio -name "*.mp3" -size 0 -delete   # 清掉 0B 檔（rtk find 不支援 -delete）
PRESENTATION_TTS=edge-tts npm run synthesize-audio
rtk proxy find public/audio -name "*.mp3" -size 0 | wc -l   # 必須是 0
```
另外 scaffold 不會帶 `scripts/tts-providers/edge-tts.sh`，需從既有專案複製。

### 💡 步驟資料單一來源（哈爾濱專案做法，可沿用）

網頁版與手機版各自維護同一份資訊，容易漏改。哈爾濱專案改成：每章 `chapters/NN-id/data.ts` 存步驟資料
（hero／route／list／stat／cards 五種 kind），網頁版章節 tsx 與 `MobilePage.tsx` 都由它渲染；
`SEGMENTS` 由各章 `steps.length` 自動算，不再手寫、不會與步數脫鉤。改行程只改 `data.ts`＋`narrations.ts`（索引對應）。

### ⚠️ 公開發佈前：對外 PDF 與 repo 內容要去敏

GitHub repo 是公開的，`doc/` 與 `public/` 全部會公開。規劃書若含訂單金額、退訂清單、個資：
- 對外下載 PDF 只留不含敏感頁的版本（`pdfseparate -f 1 -l 2` + `pdfunite`），完整版放 `doc/` 並在專案 `.gitignore` 加 `doc/*.pdf`
- 發佈前 `grep -rIl "人名/金額關鍵字"` 掃畫面、口播、文件，commit 前再掃一次 `git diff --cached`
- 使用者本人／朋友的卡通頭像、姓名是否公開，發佈前先問

### 💡 直式海報／地圖的版面

- 網頁版：直式圖放左半，`object-fit: contain` 並墊同圖模糊背景（`SplitLayout` 的 `poster` 模式），不裁切
- 開場章若要「左圖右文字」，用 `.co-stage > .x { position:absolute; inset: … }` 這種**高特異性**寫法；
  先前的 `.co-stage > *:not(.co-bg){position:relative}` 會蓋掉單一 class 的 absolute，造成圖被切
- 手機版：直式地圖做成卡片＋點擊燈箱（`createPortal` 到 body），並用 `elementFromPoint` 驗證蓋滿

### ⚠️ Wikimedia 圖片要核對「實際拍到什麼」

搜尋結果的檔名可能與內容不符（例：「Saint Sophia Cathedral」其實是冰雪節的冰雕復刻）。下載後一定看圖，
標題與用途不符就改用途或換圖；授權標示（作者／CC 版本）寫進 `registry/credits.ts` 並顯示在畫面上。

### ⚠️ 型別檢查用 `npx tsc -b`，不要用 `tsc --noEmit`

專案 tsconfig 是 solution 形式（references），`tsc --noEmit` 不會檢查任何檔案、永遠「通過」，
曾因此漏掉缺少的 SplitEnding.tsx。

### ⚠️ 更新既有行程時，改過文字的音頻必須重合成

合成腳本 `synthesize-audio.sh` **預設 skip 已存在的 mp3**（`--force` 才全部重來）。
所以當你只是「更新既有行程內容」（例如飯店、人數、行程調整）而**改動了 narrations.ts 的文字**時，
直接跑 synthesize 不會更新那幾段——它們會被當成已存在而跳過，導致語音念舊稿、和畫面矛盾。

**正確做法**（只重合成有變、不動其餘）：
```bash
# 1. 先算出「文字有改」的 narration → 對應 mp3：narrations 索引 i → 檔名 (i+1).mp3
#    例：day2[4] 改了 → day2/5.mp3；coldopen[0] 改了 → coldopen/1.mp3
# 2. 刪除這些變動的 mp3
rm -f public/audio/day2/5.mp3 public/audio/coldopen/1.mp3 ...
# 3. 重新產生 audio-segments.json，再增量合成（只補被刪的）
npm run extract-narrations
PRESENTATION_TTS=edge-tts npm run synthesize-audio
```
不要圖省事直接 `--force` 全部重合成——那會讓 34 段 mp3 全部進 git diff（二進位微差），造成無謂 churn。

> **只改文字、step 數不變 → 不用 bump STORAGE_KEY**（cursor 位置仍有效）。
> 只有「增刪 step / 章節」才 bump。

### ⚠️ 大改內容（換景點 / 改行程結構）要盤查「舊主體殘留」

當某章節是「建構在某個特定 subject 上」（例如整個 Day 2 都在講 Eboshi 雪場），
而該 subject 被抽換掉時，殘留會散落在很多非顯眼處，只改口播與主卡不夠。
**用舊主體名 grep 一次全庫**（含 src 與各 .md），逐一盤查以下落點：

```bash
rtk proxy grep -rn "舊主體名" src   # 例：grep -rn "Eboshi\|宮城藏王\|えぼし" src
```

| 常被漏掉的落點 | 檔案 |
|---|---|
| `SPLIT_IMAGES` 的圖片與註解 | `src/App.tsx` |
| 章節標題 / day-date / cardId 註解 | 各 `*.tsx` |
| RECAP / 結尾 tag 陣列 | `Day5.tsx`、`MobilePage.tsx` |
| 地圖清單 MAPS | `SplitEnding.tsx` |
| hero badge / STATS / 路線 RESORTS | `ColdOpen.tsx`、`MobilePage.tsx` |
| 全站文案（`3 座雪場` 之類） | narrations、article、CLAUDE、blueprint、outline |

CSS class 名（如 `.d2-eboshi`）、cardId（如 `mp-c-d2-eboshi`）可留著不改（純選擇器，改了徒增風險）。

### 💡 script.md 用程式從 narrations.ts 重新生成，別逐行手改

`script.md` 是各章 `narrations.ts` 的串接鏡像。內容大改後與其逐行 Edit（易錯、易漏），
不如直接依 registry 章節順序重新生成，保證 100% 同步：

```bash
python3 - <<'PY'
import re, pathlib
base = pathlib.Path("src/src/chapters")
order = ["01-coldopen","02-day1","03-day2","04-day3","05-day4","06-day5","07-must-know"]
segs = []
for ch in order:
    body = (base/ch/"narrations.ts").read_text(encoding="utf-8").split("[",1)[1]
    segs += re.findall(r'"((?:[^"\\]|\\.)*)"\s*,', body)
pathlib.Path("script.md").write_text(
    "# 口播稿\n\n" + "\n\n---\n\n".join(segs) + "\n", encoding="utf-8")
print(f"script.md 重生成 {len(segs)} 段")
PY
```

---

## Phase 5 — 交付

```bash
cd site/{project}/src && npm run dev
```

**⚠️ 完成後必做：直接給出兩個可點擊的連結**（用戶不需要自己組網址）

先確認 dev server 的 port（通常 5173，若被占則 5174、5175…）：
```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:5173/ 2>/dev/null
# 若回傳 200 → port 是 5173
```

然後直接輸出：
```
🖥️ 網頁版（投影/講解）：http://localhost:517X/
📱 手機版（LINE 分享）：http://localhost:517X/?layout=mobile
```

操作說明一起附上：
- **網頁版**：鍵盤 `↓` 下一步、`↑` 上一步；右上角切換口播 Auto 模式
- **手機版**：直接捲動；右下角 🔊 播放口播，長按可跳段

> 新專案 `vite.config.ts` 設 `base: "./"` → URL 無前綴，直接是根路徑。

---

## Phase 5.5 — 寫入系統藍圖（每次交付或大幅修改後必做）

交付後立刻在 `site/{project}/blueprint.md` 寫入（或更新）系統藍圖。

### 藍圖格式

```markdown
# 系統藍圖 — {project}
> 最後更新：YYYY-MM-DD

## 章節登錄
| NN  | id        | CSS prefix | Steps | 簡述         |
|-----|-----------|------------|-------|--------------|
| 01  | coldopen  | .co-       |  4    | 開場介紹      |
| 02  | day1      | .d1-       |  6    | Day 1 行程   |
| NN  | must-know | .mk-       |  6    | 出發前必知    |

總步數：XX 步（= narrations.ts 段數 = 音頻數量，三者必須一致）

## 關鍵檔案
| 檔案（相對 src/） | 關鍵內容 |
|---|---|
| src/registry/chapters.ts | CHAPTERS 陣列 |
| src/App.tsx | SPLIT_IMAGES 對照、isMobileMode 判斷 |
| src/hooks/useStepper.ts | STORAGE_KEY = "vN" |
| src/styles/tokens.css | 主題色 token |
| src/components/MobilePage.tsx | SEGMENTS 陣列 |
| src/components/SplitEnding.tsx | MAPS 陣列 |
| public/audio/<id>/<N>.mp3 | 口播音頻 |

## 主題色
--surface / --accent / --text 實際值

## 特殊 hack
- split.css 修正清單
- 其他 workaround

## TTS 狀態
Provider: edge-tts　Voice: zh-TW-HsiaoChenNeural
已合成：XX / XX 段
```

---

## 重要技術細節（踩過的坑）

### 1. LINE 內建瀏覽器自動跳出
```html
<script>
  (function () {
    if (navigator.userAgent.indexOf('Line/') > -1) {
      var href = location.href;
      if (href.indexOf('openExternalBrowser') === -1)
        location.replace(href + (href.indexOf('?') > -1 ? '&' : '?') + 'openExternalBrowser=1');
    }
  })();
</script>
```
舊版 LINE 不支援時，顯示 banner 引導手動開啟：
```tsx
const isLineBrowser = navigator.userAgent.indexOf('Line/') > -1;
{isLineBrowser && (
  <div className="mp-line-banner">
    請點右上角 <strong> ··· </strong>→<strong> 在瀏覽器中開啟 </strong>以獲得最佳體驗
  </div>
)}
```

### 2. Google Maps 按鈕（MapBtn）
```tsx
function MapBtn({ q }: { q: string }) {
  return (
    <a href={`https://maps.google.com/?q=${encodeURIComponent(q)}`}
       target="_blank" rel="noopener noreferrer" className="mp-map-btn"
       onClick={e => e.stopPropagation()}>
      <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
    </a>
  );
}
```
> ⚠️ MapBtn 用英文搜尋字串，不要用中文或日文地址。

### 3. FAB 長按 Scrubber
- `touch-action: none` 在 FAB 按鈕上
- 移動超過 8px → 取消長按計時
- 長按 500ms → 開啟 Scrubber + 震動 `navigator.vibrate(40)`

### 4. 播放鎖定滑動（Scroll Lock）
正確做法：`touchmove` 監聽器 + ref（勿用透明 overlay，iOS Safari bug）
```tsx
const scrollLockedRef = useRef(false);
const handleLock   = useCallback(() => { scrollLockedRef.current = true;  }, []);
const handleUnlock = useCallback(() => { scrollLockedRef.current = false; }, []);

useEffect(() => {
  const root = document.getElementById("root");
  if (!root) return;
  const preventScroll = (e: TouchEvent) => {
    if (scrollLockedRef.current) e.preventDefault();
  };
  root.addEventListener("touchmove", preventScroll, { passive: false });
  return () => root.removeEventListener("touchmove", preventScroll);
}, []);
```

### 5. 視窗等比例縮放 CSS（取代 1920px transform scale）
```css
.stage-frame {
  width: min(100vw, calc(100vh * 16 / 9));
  height: min(100vh, calc(100vw * 9 / 16));
}
```
字體全用 `clamp()`：
```css
.dX-day-title { font-size: clamp(32px, 3.6vw, 48px); }
```
split.css：`.split-left { flex: 0 0 50%; }`（不用 960px）

### 5.5 全螢幕 Lightbox / Modal 必須用 Portal 掛到 document.body

卡片進場動畫常見寫法 `@keyframes card-in { from{transform:translateX(20px)} to{transform:translateX(0)} }`，
即使動畫結束停在 `translateX(0)`，該元素仍然「有 transform 屬性值」（不是 `none`），
依 CSS 規範會對子孫的 `position: fixed` 元素建立新的 containing block——
若在卡片內直接 render 一個 `position:fixed; inset:0` 的全螢幕燈箱，
會被限制在卡片的框內顯示，蓋不滿全螢幕（桌面版被鎖在 split-right 面板、手機版被鎖在單一卡片高度）。

**正確做法**：任何全螢幕 overlay（圖片放大、Modal）一律用 `createPortal(<Overlay/>, document.body)`，
不要依賴卡片本身的定位脈絡。

**⚠️ 驗證陷阱**：headless screenshot 對這種 portal + fixed 疊層有時會有渲染假象
（screenshot 看起來沒蓋滿全螢幕，但 DOM 的 `getBoundingClientRect()` 和
`elementFromPoint()` 都顯示已經蓋滿）。**判斷是否真的蓋滿，要用 `elementFromPoint`
或實際點擊測試，不要只看 screenshot。**

### 6. Scaffold 中文路徑問題
```bash
# ❌ 錯誤：絕對路徑含中文
bash scaffold.sh /Users/blackjtsai/Documents/web-video/site/20261220仙台/src
# ✅ 正確：先 cd，再相對路徑
cd /Users/blackjtsai/Documents/web-video/site/20261220仙台
bash ~/.claude/skills/web-video-presentation/scripts/scaffold.sh src --theme=sunset-zine
```

### 7. Scaffold 預設 GitHub 圖示（必須移除）
```tsx
<ProgressBar githubUrl={null} ... />
```

### 8. 新增章節流程
1. 建 `src/chapters/<NN>-<id>/narrations.ts` + `.tsx` + `.css`
2. 在 `src/registry/chapters.ts` 加 import + 陣列項目
3. `npx tsc --noEmit`
4. `npm run extract-narrations`
5. `PRESENTATION_TTS=edge-tts npm run synthesize-audio`
6. Bump `STORAGE_KEY`（`hooks/useStepper.ts`：v5 → v6）

### 9. GitHub Pages 部署前必檢查 `vite.config.ts` 的 `base`

`vite.config.ts` 必須有這一行，scaffold 範本曾經漏掉過（2026-08-17 於志賀高原專案發現並修正範本本身）：
```ts
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE ?? "./",   // ← 這行不能少
  server: { ... },
});
```
少了這行，本機 `npm run dev` 完全正常（用相對路徑），但正式部署 build 會出事：
`VITE_BASE=/web-video/{slug}/ npm run build` 後 `dist/index.html` 的 assets 路徑會是絕對根路徑
`/assets/...` 而非 `/web-video/{slug}/assets/...`，部署到 GitHub Pages 子路徑後資源全部 404、頁面空白。
`curl` 測資源本身可能還是 200（因為裸 `/assets/...` 路徑在 `blackjtsai.github.io` 根目錄可能剛好也有其他專案的同名資源，或單純測試的是錯誤網域），
不能只靠 curl 判斷部署成功，**發佈前務必跑一次帶 `VITE_BASE` 的正式 build，grep `dist/index.html` 確認路徑前綴正確**：
```bash
cd site/{project}/src
VITE_BASE=/web-video/{slug}/ npm run build
grep -o 'src="[^"]*"\|href="[^"]*"' dist/index.html
# 必須看到 /web-video/{slug}/assets/... 開頭
```
若已經推上去才發現空白，用 Playwright 打開頁面看 network 404（比單純 curl 更可靠，能看出瀏覽器實際載入失敗的請求）：
```python
page.on("response", lambda r: print(r.status, r.url) if r.status >= 400 else None)
page.goto("https://blackjtsai.github.io/web-video/{slug}/?layout=mobile", wait_until="networkidle")
```

---

## Checkpoint 清單

### Checkpoint 1（Phase 1 結束）
- [ ] 圖片對應正確（封面 / 每日）？
- [ ] 行程天數 / 章節切分合理？
- [ ] 有「出發前必知」或「伴手禮」章節？
- [ ] 有 PDF 手冊要提供下載嗎？

### Checkpoint 2（網頁版全章驗收）
- [ ] 視覺氣質對？主題色符合旅遊調性？
- [ ] 封面圖人物沒被裁切？
- [ ] 節奏對？某些步太快 / 太慢？
- [ ] 各章節圖片左半正確顯示？右側無重複背景圖？
- [ ] 最後一步 `↓` 彈出 SplitEnding？PDF 按鈕 / 地圖連結正常？

### 手機版驗收
- [ ] [`ROUTE-NAV.md`](references/ROUTE-NAV.md) 的驗收清單全過（日期列、路線區塊、PDF）
- [ ] 封面圖等比例顯示，無裁切、無漸層 overlay？
- [ ] 播放時無法手動捲動（touchmove 被攔截）？
- [ ] 暫停後可立刻自由捲動？
- [ ] FAB 播放 / 長按 Scrubber 正常？
- [ ] 地圖按鈕點開 Google Maps 正確？
- [ ] LINE 開啟自動跳出外部瀏覽器？
- [ ] LINE 分享預覽卡有圖、有標題？（og:image 用橫幅圖）

### Phase 4 音頻驗收
- [ ] 播放時頁面自動捲到對應卡片？
- [ ] 所有段落都有 mp3？

---

## 相關資源

| 文件 | 時機 |
|---|---|
| [`.claude/commands/references/MOBILE-CRAFT.md`](references/MOBILE-CRAFT.md) | Phase 3 必讀：完整 FAB + Scroll Lock 規範 |
| `~/.claude/skills/web-video-presentation/` | Phase 2 scaffold 腳本 |
| 澎湖範例：`site/20260528澎湖四日遊/src/` | 完整參考實作 |
