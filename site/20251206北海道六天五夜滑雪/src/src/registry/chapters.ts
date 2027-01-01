// ============================================================
// 檔案名稱：chapters.ts
// 中文名稱：章節登錄
// 功能說明：章節順序=簡報順序
// 所屬模組：registry
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================
import type { ChapterDef } from "./types";
import type { ChapterData } from "./trip";
import { makeChapter } from "../components/DayView";
import * as C0 from "../chapters/01-coldopen/data";
import { narrations as N0 } from "../chapters/01-coldopen/narrations";
import * as C1 from "../chapters/02-day1/data";
import { narrations as N1 } from "../chapters/02-day1/narrations";
import * as C2 from "../chapters/03-day2/data";
import { narrations as N2 } from "../chapters/03-day2/narrations";
import * as C3 from "../chapters/04-day3/data";
import { narrations as N3 } from "../chapters/04-day3/narrations";
import * as C4 from "../chapters/05-day4/data";
import { narrations as N4 } from "../chapters/05-day4/narrations";
import * as C5 from "../chapters/06-day5/data";
import { narrations as N5 } from "../chapters/06-day5/narrations";
import * as C6 from "../chapters/07-day6/data";
import { narrations as N6 } from "../chapters/07-day6/narrations";
import * as C7 from "../chapters/08-recap/data";
import { narrations as N7 } from "../chapters/08-recap/narrations";

export const CHAPTERS: (ChapterDef & { data: ChapterData })[] = [
  { id: "coldopen", title: "開場", narrations: N0, data: C0, Component: makeChapter(C0) },
  { id: "day1", title: "Day 1", narrations: N1, data: C1, Component: makeChapter(C1) },
  { id: "day2", title: "Day 2", narrations: N2, data: C2, Component: makeChapter(C2) },
  { id: "day3", title: "Day 3", narrations: N3, data: C3, Component: makeChapter(C3) },
  { id: "day4", title: "Day 4", narrations: N4, data: C4, Component: makeChapter(C4) },
  { id: "day5", title: "Day 5", narrations: N5, data: C5, Component: makeChapter(C5) },
  { id: "day6", title: "Day 6", narrations: N6, data: C6, Component: makeChapter(C6) },
  { id: "recap", title: "回味", narrations: N7, data: C7, Component: makeChapter(C7) },
];
