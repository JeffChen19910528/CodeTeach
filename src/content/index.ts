import type { LanguageId } from "../engines/types";
import type { Chapter } from "./types";
import { getDynamicChapters, mergeChapters } from "../services/contentUpdater";
import { isLanguageId } from "../languages";

type Loader = () => Promise<{ default: Chapter[] }>;

// 各語言教材分割成獨立 chunk，進入該語言時才下載與解析
const loaders: Record<LanguageId, Loader> = {
  python: () => import("./python"),
  javascript: () => import("./javascript"),
  sql: () => import("./sql"),
  c: () => import("./c"),
  cpp: () => import("./cpp"),
  java: () => import("./java"),
  csharp: () => import("./csharp"),
  visualbasic: () => import("./visualbasic"),
  r: () => import("./r"),
  delphi: () => import("./delphi"),
};

export async function loadChapters(lang: LanguageId): Promise<Chapter[]> {
  if (!isLanguageId(lang)) return [];
  const staticChapters = (await loaders[lang]()).default;
  return mergeChapters(staticChapters, getDynamicChapters(lang));
}
