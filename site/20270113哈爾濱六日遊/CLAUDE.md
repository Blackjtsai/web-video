# 20270113 哈爾濱＋北京 6 天 5 夜（2 人・−20°C 探險）

詳見 [blueprint.md](blueprint.md)。通用規則見上層 `../../CLAUDE.md`。

## 指令
```bash
cd src && npm run dev          # 網頁版 http://localhost:5173/　手機版 ?layout=mobile
npm run extract-narrations && PRESENTATION_TTS=edge-tts npm run synthesize-audio
npx tsc -b                     # 真正的型別檢查（tsc --noEmit 對 solution tsconfig 不會檢查）
```

## 改內容的方式
步驟內容在 `src/src/chapters/*/data.ts`，口播在同資料夾 `narrations.ts`（索引一一對應）；網頁版與手機版自動同步。
改了口播文字 → 刪對應 mp3 再增量合成，勿 --force。

## 主題色
harbin-ice：深夜藍 #0a1830＋冰藍 #7fd8ff＋紅 #ff5a4d。

## 發佈
https://blackjtsai.github.io/web-video/harbin/（手機版 ?layout=mobile）。`doc/*.pdf` 含訂單金額，已 .gitignore；對外 PDF 只用 src/public 內 2 頁去價格版。
