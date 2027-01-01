# 2025 北海道六天五夜滑雪回憶錄

回憶型網站（事後補做）：網頁版＋手機版（`?layout=mobile`）＋33 段口播。發佈：GitHub Pages `/web-video/hokkaido-ski-2025/`。封面與路線圖海報為使用者提供的 AI 生成圖。系統藍圖見 [blueprint.md](blueprint.md)。

```bash
cd src && npm run dev
```

## 規則
- 時間與路線停靠點以照片 EXIF 為準（與 doc/說明.md 衝突時）。
- 不顯示住宿金額、不寫航班號（未確認）。
- `doc/` 整個不進版控（原始照片、影片、含金額筆記）。
- 上網照片一律移除 EXIF、車牌模糊。
