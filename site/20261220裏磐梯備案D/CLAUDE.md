# 20261220裏磐梯備案D — 仙台・裏磐梯滑雪 Plan D 最終版

**狀態**：8 章 35 步、35 段口播（edge-tts）、網頁版（海報分割）＋手機版＋互動路線圖。發佈：GitHub Pages `/web-video/urabandai-pland/`。

```bash
cd src && npm run dev            # http://localhost:5183/ ；手機版 /?layout=mobile
npx tsc -b
VITE_BASE=/web-video/urabandai-pland/ npm run build
```
規則：`narrations.ts` 長度＝步數＝音頻段數；卡片內容 Day*.tsx／MobilePage／SplitEnding 三處同步；公開 repo 不放訂單編號、PIN、金額、取消條件、個人電話；`doc/*.pdf` gitignore；海報為 AI 生成，地圖海報僅示意。
