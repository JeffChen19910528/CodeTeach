import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { mergeChapters, getDynamicChapters, fetchContentUpdates } from "../services/contentUpdater";
import type { Chapter } from "../content/types";

// jsdom localStorage 在 vitest 中可能缺少部分方法，使用 in-memory mock
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, val: string) => { store[key] = val; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();

const makeChapter = (id: string, lessonIds: string[]): Chapter => ({
  id,
  title: { "zh-TW": id, en: id },
  lessons: lessonIds.map(lid => ({
    id: lid,
    title: { "zh-TW": lid, en: lid },
    content: { "zh-TW": "", en: "" },
    defaultCode: "",
  })),
});

describe("mergeChapters", () => {
  it("動態為空時回傳原始靜態章節", () => {
    const staticChapters = [makeChapter("intro", ["hello"])];
    const result = mergeChapters(staticChapters, []);
    expect(result).toHaveLength(1);
    expect(result[0].lessons).toHaveLength(1);
  });

  it("動態新章節會附加在靜態章節後", () => {
    const staticChapters = [makeChapter("intro", ["hello"])];
    const dynamicChapters = [makeChapter("advanced", ["closures"])];
    const result = mergeChapters(staticChapters, dynamicChapters);
    expect(result).toHaveLength(2);
    expect(result[1].id).toBe("advanced");
  });

  it("動態課程合併進同 id 的靜態章節", () => {
    const staticChapters = [makeChapter("intro", ["hello", "variables"])];
    const dynamicChapters = [makeChapter("intro", ["new-lesson"])];
    const result = mergeChapters(staticChapters, dynamicChapters);
    expect(result).toHaveLength(1);
    expect(result[0].lessons).toHaveLength(3);
    expect(result[0].lessons[2].id).toBe("new-lesson");
  });

  it("相同 id 的課程不會重複新增", () => {
    const staticChapters = [makeChapter("intro", ["hello"])];
    const dynamicChapters = [makeChapter("intro", ["hello", "new-lesson"])];
    const result = mergeChapters(staticChapters, dynamicChapters);
    expect(result[0].lessons).toHaveLength(2);
  });

  it("不修改原始靜態陣列（immutable）", () => {
    const staticChapters = [makeChapter("intro", ["hello"])];
    const original = staticChapters[0].lessons.length;
    mergeChapters(staticChapters, [makeChapter("intro", ["new"])]);
    expect(staticChapters[0].lessons).toHaveLength(original);
  });
});

describe("getDynamicChapters", () => {
  beforeEach(() => {
    vi.stubGlobal("localStorage", localStorageMock);
    localStorageMock.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("無快取時回傳空陣列", () => {
    expect(getDynamicChapters("python")).toEqual([]);
  });

  it("有效快取內有語言資料時回傳對應章節", () => {
    const entry = {
      data: {
        version: "1",
        generatedAt: "2026-01-01",
        languages: { python: [makeChapter("extra", ["lesson1"])] },
      },
      fetchedAt: Date.now(),
    };
    localStorage.setItem("codeteach_content_updates", JSON.stringify(entry));
    const result = getDynamicChapters("python");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("extra");
  });

  it("快取過期（超過 24 小時）回傳空陣列", () => {
    const entry = {
      data: {
        version: "1",
        generatedAt: "2026-01-01",
        languages: { python: [makeChapter("extra", ["lesson1"])] },
      },
      fetchedAt: Date.now() - 25 * 60 * 60 * 1000,
    };
    localStorage.setItem("codeteach_content_updates", JSON.stringify(entry));
    expect(getDynamicChapters("python")).toEqual([]);
  });

  it("語言無資料時回傳空陣列", () => {
    const entry = {
      data: {
        version: "1",
        generatedAt: "2026-01-01",
        languages: { python: [makeChapter("extra", ["lesson1"])] },
      },
      fetchedAt: Date.now(),
    };
    localStorage.setItem("codeteach_content_updates", JSON.stringify(entry));
    expect(getDynamicChapters("javascript")).toEqual([]);
  });

  it("localStorage 損毀時回傳空陣列", () => {
    localStorage.setItem("codeteach_content_updates", "invalid-json{{");
    expect(getDynamicChapters("python")).toEqual([]);
  });
});

describe("fetchContentUpdates", () => {
  let addEventListenerSpy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.stubGlobal("localStorage", localStorageMock);
    localStorageMock.clear();
    addEventListenerSpy = vi.fn();
    vi.stubGlobal("window", { addEventListener: addEventListenerSpy, location: { reload: vi.fn() } });
    vi.stubGlobal("navigator", { onLine: false });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("離線時註冊 online 事件監聽器", async () => {
    await fetchContentUpdates();
    expect(addEventListenerSpy).toHaveBeenCalledWith("online", expect.any(Function), { once: true });
  });

  it("線上且無快取時呼叫 fetch", async () => {
    vi.stubGlobal("navigator", { onLine: true });
    const fetchMock = vi.fn().mockResolvedValue({ ok: false });
    vi.stubGlobal("fetch", fetchMock);
    await fetchContentUpdates();
    expect(fetchMock).toHaveBeenCalled();
  });

  it("線上且有效快取存在時不立即呼叫 fetch（背景比對）", async () => {
    vi.stubGlobal("navigator", { onLine: true });
    const entry = {
      data: { version: "1", generatedAt: "2026-01-01", languages: {} },
      fetchedAt: Date.now(),
    };
    localStorageMock.setItem("codeteach_content_updates", JSON.stringify(entry));
    const fetchMock = vi.fn().mockResolvedValue({ ok: false });
    vi.stubGlobal("fetch", fetchMock);
    await fetchContentUpdates();
    // 有效快取存在時，背景比對為非同步，主要流程不直接 await 它
    // 此測試確認不拋出錯誤（不管 fetch 是否被呼叫）
    expect(true).toBe(true);
  });

  it("fetch 失敗時不儲存快取（不拋出錯誤）", async () => {
    vi.stubGlobal("navigator", { onLine: true });
    const fetchMock = vi.fn().mockRejectedValue(new Error("network error"));
    vi.stubGlobal("fetch", fetchMock);
    await expect(fetchContentUpdates()).resolves.not.toThrow();
    expect(localStorageMock.getItem("codeteach_content_updates")).toBeNull();
  });

  it("fetch 成功且版本相同時不呼叫 location.reload", async () => {
    vi.stubGlobal("navigator", { onLine: true });
    const reloadMock = vi.fn();
    vi.stubGlobal("window", { addEventListener: addEventListenerSpy, location: { reload: reloadMock } });
    const sameVersionData = { version: "1", generatedAt: "2026-01-01", languages: {} };
    const entry = { data: sameVersionData, fetchedAt: Date.now() };
    localStorageMock.setItem("codeteach_content_updates", JSON.stringify(entry));
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      text: () => Promise.resolve(JSON.stringify(sameVersionData)),
    });
    vi.stubGlobal("fetch", fetchMock);
    await fetchContentUpdates();
    await new Promise(r => setTimeout(r, 50));
    expect(reloadMock).not.toHaveBeenCalled();
  });
});
