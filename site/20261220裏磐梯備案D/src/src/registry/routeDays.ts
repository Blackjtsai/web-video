// ============================================================
// 檔案名稱：routeDays.ts
// 中文名稱：Plan D 每日路線定義
// 功能說明：每日路線的站點與 Google Maps 搜尋字串
// 所屬模組：registry
// 建立日期：2026-12-14
// 修改日期：2026-12-14
// 開發者　：Claude
// ============================================================
import type { RouteDay, RoutePlace } from "../components/RouteMap";

const P = {
  SDJ: { key: "SDJ", name: "仙台機場", q: "仙台空港" },
  NH: { key: "NH", name: "名取酒店", q: "バリュー・ザ・ホテル仙台名取" },
  NK: { key: "NK", name: "貓魔北區（滑雪場入口）", q: "星野リゾート ネコマ マウンテン 北エリア" },
  GR: { key: "GR", name: "裏磐梯（五色之森一帶）", q: "裏磐梯湖畔リゾート五色の森" },
  KH: { key: "KH", name: "郡山飯店", q: "コンフォートホテル郡山" },
  SD: { key: "SD", name: "仙台市區", q: "仙台駅" },
  OUT: { key: "OUT", name: "仙台港 Outlet", q: "三井アウトレットパーク仙台港" },
} satisfies Record<string, RoutePlace>;

/** 裏磐梯備案每日路線（Day 3 為雪場與住宿間短程往返，不另畫）。 */
export const ROUTE_DAYS: RouteDay[] = [
  { id: "d1", label: "Day 1", sub: "12/20 仙台機場 → 名取過夜", stops: [P.SDJ, P.NH] },
  { id: "d2", label: "Day 2", sub: "12/21 名取 → 貓魔北區 → 五色之森", stops: [P.NH, P.NK, P.GR] },
  { id: "d4", label: "Day 4", sub: "12/23 裏磐梯 → 郡山", stops: [P.GR, P.KH] },
  { id: "d5", label: "Day 5", sub: "12/24 郡山 → 仙台 → Outlet", stops: [P.KH, P.SD, P.OUT] },
];
