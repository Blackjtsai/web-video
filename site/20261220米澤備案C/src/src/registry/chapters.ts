import type { ChapterDef } from "./types";
import ColdOpen from "../chapters/01-coldopen/ColdOpen";
import { narrations as ColdOpenNarrations } from "../chapters/01-coldopen/narrations";
import PlanC from "../chapters/02-plan-c/PlanC";
import { narrations as PlanCNarrations } from "../chapters/02-plan-c/narrations";
import Day1 from "../chapters/03-day1/Day1";
import { narrations as Day1Narrations } from "../chapters/03-day1/narrations";
import Day2 from "../chapters/04-day2/Day2";
import { narrations as Day2Narrations } from "../chapters/04-day2/narrations";
import Day3 from "../chapters/05-day3/Day3";
import { narrations as Day3Narrations } from "../chapters/05-day3/narrations";
import Day4 from "../chapters/06-day4/Day4";
import { narrations as Day4Narrations } from "../chapters/06-day4/narrations";
import Day5 from "../chapters/07-day5/Day5";
import { narrations as Day5Narrations } from "../chapters/07-day5/narrations";
import MustKnow from "../chapters/08-must-know/MustKnow";
import { narrations as MustKnowNarrations } from "../chapters/08-must-know/narrations";

/** 章節順序 = 簡報順序；每章 narrations 長度即步數（唯一真相源）。 */
export const CHAPTERS: ChapterDef[] = [
  { id: "coldopen", title: "開場", narrations: ColdOpenNarrations, Component: ColdOpen },
  { id: "plan-c", title: "Plan C", narrations: PlanCNarrations, Component: PlanC },
  { id: "day1", title: "Day 1", narrations: Day1Narrations, Component: Day1 },
  { id: "day2", title: "Day 2", narrations: Day2Narrations, Component: Day2 },
  { id: "day3", title: "Day 3", narrations: Day3Narrations, Component: Day3 },
  { id: "day4", title: "Day 4", narrations: Day4Narrations, Component: Day4 },
  { id: "day5", title: "Day 5", narrations: Day5Narrations, Component: Day5 },
  { id: "must-know", title: "出發前必知", narrations: MustKnowNarrations, Component: MustKnow },
];
