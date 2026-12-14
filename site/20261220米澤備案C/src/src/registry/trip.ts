// ============================================================
// 檔案名稱：trip.ts
// 中文名稱：行程資料型別
// 功能說明：各章 data.ts 與手機版共用的步驟資料型別
// 所屬模組：chapters/registry
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================

export type MapRef = [label: string, query: string];

/** 程度：b 初級／m 中級／a 上級。 */
export type Level = "b" | "m" | "a";
/** 雪道：[名稱, 程度, 長度 m（選填）, 最大坡度°（選填）]。 */
export type Course = [name: string, level: Level, lengthM?: number, slopeDeg?: number];
export interface TrailGroup { title: string; courses: Course[] }

export type Step =
  | { kind: "hero"; narration: string; tag: string; title: string[]; sub: string; chips: string[]; maps?: MapRef[] }
  | { kind: "route"; narration: string; tag: string; a: [string, string]; b: [string, string]; mid: string; note: string; maps?: MapRef[] }
  | { kind: "list"; narration: string; tag: string; title: string; items: [string, string][]; maps?: MapRef[] }
  | { kind: "stat"; narration: string; tag: string; big: string; title: string; sub: string; extra?: string[]; maps?: MapRef[] }
  | { kind: "trail"; narration: string; tag: string; title: string; sub: string; features: string[]; groups: TrailGroup[]; note?: string; links?: [string, string][]; maps?: MapRef[] }
  | { kind: "cards"; narration: string; tag: string; title: string; cards: [string, string, string][]; maps?: MapRef[] };

export interface Hotel { name: string; en: string; q: string; note: string; meal: string | null }

export interface ChapterMeta {
  dtag?: string;       // 網頁版頂部日期標籤
  dtitle?: string;     // 當日標題
  hotel?: Hotel | null;
}
