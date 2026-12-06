import type { LanguageId } from "../engines/types";
import type { Chapter } from "../content/types";
import { MAX_CONTENT_CHARS, parseDynamicContent, type DynamicContent } from "./contentSchema";

export type { DynamicContent };

const CACHE_KEY = "codeteach_content_updates";
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

const UPDATE_URL =
  "https://raw.githubusercontent.com/JeffChen19910528/CodeTeach/master/content-updates.json";

interface CacheEntry {
  data: DynamicContent;
  fetchedAt: number;
}

// 快取解析結果：原始字串未變時不重複 JSON.parse 與驗證
let memo: { raw: string; entry: CacheEntry | null } | null = null;

function parseCache(raw: string): CacheEntry | null {
  try {
    const parsed = JSON.parse(raw) as Partial<CacheEntry> | null;
    const data = parseDynamicContent(parsed?.data);
    return data && typeof parsed?.fetchedAt === "number" ? { data, fetchedAt: parsed.fetchedAt } : null;
  } catch {
    return null;
  }
}

function loadCache(): CacheEntry | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    if (memo?.raw !== raw) memo = { raw, entry: parseCache(raw) };
    return memo.entry;
  } catch {
    return null;
  }
}

function isCacheValid(entry: CacheEntry): boolean {
  return Date.now() - entry.fetchedAt < CACHE_TTL;
}

const listeners = new Set<() => void>();

/** 內容版本更新時通知訂閱者（取代整頁重新載入，避免使用者編輯中的程式碼遺失） */
export function subscribeContentUpdates(listener: () => void): () => void {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

function saveCache(data: DynamicContent): void {
  const previousVersion = loadCache()?.data.version;
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ data, fetchedAt: Date.now() }));
  } catch {
    return; // localStorage 空間不足，跳過快取
  }
  if (data.version !== previousVersion) listeners.forEach((notify) => notify());
}

export function getDynamicChapters(lang: LanguageId): Chapter[] {
  const entry = loadCache();
  if (!entry || !isCacheValid(entry)) return [];
  return entry.data.languages[lang] ?? [];
}

/** 以 Map / Set 合併，時間複雜度 O(章節數 + 課程數)；不修改輸入。 */
export function mergeChapters(staticChapters: Chapter[], dynamicChapters: Chapter[]): Chapter[] {
  if (!dynamicChapters.length) return staticChapters;

  const merged = new Map<string, { chapter: Chapter; lessonIds: Set<string> }>();

  for (const source of [staticChapters, dynamicChapters]) {
    for (const incoming of source) {
      let target = merged.get(incoming.id);
      if (!target) {
        target = { chapter: { ...incoming, lessons: [] }, lessonIds: new Set() };
        merged.set(incoming.id, target);
      }
      for (const lesson of incoming.lessons) {
        if (target.lessonIds.has(lesson.id)) continue;
        target.lessonIds.add(lesson.id);
        target.chapter.lessons.push(lesson);
      }
    }
  }

  return Array.from(merged.values(), (m) => m.chapter);
}

async function fetchRemote(): Promise<DynamicContent | null> {
  try {
    const res = await fetch(UPDATE_URL, {
      signal: AbortSignal.timeout(8000),
      cache: "no-cache",
    });
    if (!res.ok) return null;
    const text = await res.text();
    if (text.length > MAX_CONTENT_CHARS) return null;
    return parseDynamicContent(JSON.parse(text));
  } catch {
    return null;
  }
}

async function refresh(): Promise<void> {
  const data = await fetchRemote();
  if (data) saveCache(data);
}

export async function fetchContentUpdates(): Promise<void> {
  if (!navigator.onLine) {
    window.addEventListener("online", () => void fetchContentUpdates(), { once: true });
    return;
  }

  const entry = loadCache();

  // 沒有快取或已過期 → 等待抓取；有效快取 → 背景更新，不阻塞
  if (!entry || !isCacheValid(entry)) await refresh();
  else void refresh();
}
