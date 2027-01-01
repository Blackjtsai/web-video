// ============================================================
// 檔案名稱：trip.ts
// 中文名稱：行程型別與地圖連結
// 功能說明：步驟資料型別、Google Maps 單點與整日路線網址
// 所屬模組：registry
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================

export type MapRef = [label: string, query: string];

export interface Step {
  time: string; tag: string; title: string; note: string;
  photos: string[]; narration: string; place: MapRef | null;
}
export interface ChapterMeta { dtag: string; dtitle: string; route: MapRef[]; hotel: MapRef | null }
export interface ChapterData { meta: ChapterMeta; steps: Step[] }

/** 下載用 PDF 檔名（由 scripts/make-pdf.py 產出）。 */
export const PDF_FILE = "2025北海道滑雪回憶錄.pdf";

/** 單一地點的 Google Maps 搜尋網址。 */
export const placeUrl = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/** 整日開車路線網址（首=起點、末=終點、中間=停靠點）。 */
export function routeUrl(route: MapRef[]) {
  const p = new URLSearchParams({
    api: "1", travelmode: "driving",
    origin: route[0]![1], destination: route[route.length - 1]![1],
  });
  const mid = route.slice(1, -1).map(r => r[1]);
  if (mid.length) p.set("waypoints", mid.join("|"));
  return `https://www.google.com/maps/dir/?${p}`;
}
