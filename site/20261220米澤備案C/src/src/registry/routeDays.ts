// ============================================================
// 檔案名稱：routeDays.ts
// 中文名稱：Plan C 每日路線定義
// 功能說明：每日（含 Day 4／Day 5 北上、南下分支）的站點與 Google Maps 搜尋字串
// 所屬模組：registry
// 建立日期：2026-12-14
// 修改日期：2026-12-14
// 開發者　：Claude
// ============================================================
import type { RouteDay, RoutePlace } from "../components/RouteMap";

const P = {
  SDJ: { key: "SDJ", name: "仙台機場", q: "仙台空港" },
  NH: { key: "NH", name: "名取酒店", q: "バリュー・ザ・ホテル仙台名取" },
  TG: { key: "TG", name: "天元台高原", q: "天元台高原スキー場" },
  MV: { key: "MV", name: "米澤飯店", q: "ホテルモントビュー米沢" },
  ZAO: { key: "ZAO", name: "藏王溫泉滑雪場", q: "蔵王温泉スキー場" },
  SD: { key: "SD", name: "仙台市區", q: "仙台駅" },
  OUT: { key: "OUT", name: "仙台港 Outlet", q: "三井アウトレットパーク仙台港" },
  GR: { key: "GR", name: "裏磐梯 Grandeco", q: "グランデコスノーリゾート" },
  KH: { key: "KH", name: "郡山飯店", q: "コンフォートホテル郡山" },
} satisfies Record<string, RoutePlace>;

/** Plan C 路線：Day 1–3 單一路線，Day 4／Day 5 各分北上（C-1）與南下（C-2）。 */
export const ROUTE_DAYS: RouteDay[] = [
  { id: "d1", label: "Day 1", sub: "12/20 仙台機場 → 名取過夜", stops: [P.SDJ, P.NH] },
  { id: "d2", label: "Day 2", sub: "12/21 名取 → 天元台 → 米澤", stops: [P.NH, P.TG, P.MV] },
  { id: "d3", label: "Day 3", sub: "12/22 米澤 ⇄ 天元台（滑雪往返）", stops: [P.MV, P.TG, P.MV] },
  { id: "d4a", label: "Day 4 C-1", sub: "12/23 北上：米澤 → 藏王 → 仙台", stops: [P.MV, P.ZAO, P.SD] },
  { id: "d4b", label: "Day 4 C-2", sub: "12/23 南下：米澤 → 裏磐梯 → 郡山", stops: [P.MV, P.GR, P.KH] },
  { id: "d5a", label: "Day 5 C-1", sub: "12/24 仙台 → Outlet → 機場", stops: [P.SD, P.OUT, P.SDJ] },
  { id: "d5b", label: "Day 5 C-2", sub: "12/24 郡山 → 仙台 → Outlet → 機場", stops: [P.KH, P.SD, P.OUT, P.SDJ] },
];
