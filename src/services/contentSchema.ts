import type { Chapter, Exercise, Lesson } from "../content/types";
import type { LanguageId } from "../engines/types";
import { LANGUAGE_IDS } from "../languages";

export interface DynamicContent {
  version: string;
  generatedAt: string;
  languages: Partial<Record<LanguageId, Chapter[]>>;
}

/** 遠端內容大小上限（字元） */
export const MAX_CONTENT_CHARS = 2 * 1024 * 1024;

/** id 會進入路由路徑，只允許安全字元 */
const SAFE_ID = /^[\w-]{1,64}$/;

type Obj = Record<string, unknown>;

const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const isLocalized = (v: unknown) => isObj(v) && typeof v["zh-TW"] === "string" && typeof v.en === "string";
const isId = (v: unknown) => typeof v === "string" && SAFE_ID.test(v);

function isExercise(v: unknown): v is Exercise {
  return isObj(v) && isLocalized(v.question) && isLocalized(v.hint) && typeof v.answer === "string";
}

function isLesson(v: unknown): v is Lesson {
  return (
    isObj(v) &&
    isId(v.id) &&
    isLocalized(v.title) &&
    isLocalized(v.content) &&
    typeof v.defaultCode === "string" &&
    (v.exercise === undefined || isExercise(v.exercise))
  );
}

function sanitizeChapters(v: unknown): Chapter[] {
  if (!Array.isArray(v)) return [];
  const chapters: Chapter[] = [];
  for (const c of v) {
    if (!isObj(c) || !isId(c.id) || !isLocalized(c.title) || !Array.isArray(c.lessons)) continue;
    const lessons = c.lessons.filter(isLesson);
    if (lessons.length) chapters.push({ ...(c as unknown as Chapter), lessons });
  }
  return chapters;
}

/** 驗證外部來源（遠端 JSON / localStorage）的內容；結構不符的部分會被丟棄。 */
export function parseDynamicContent(raw: unknown): DynamicContent | null {
  if (!isObj(raw) || typeof raw.version !== "string" || !isObj(raw.languages)) return null;
  const languages: DynamicContent["languages"] = {};
  for (const lang of LANGUAGE_IDS) {
    const chapters = sanitizeChapters(raw.languages[lang]);
    if (chapters.length) languages[lang] = chapters;
  }
  return {
    version: raw.version,
    generatedAt: typeof raw.generatedAt === "string" ? raw.generatedAt : "",
    languages,
  };
}
