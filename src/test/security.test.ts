import { describe, it, expect, vi, afterEach } from "vitest";
import { parseDynamicContent } from "../services/contentSchema";
import { mergeChapters } from "../services/contentUpdater";
import { transpileVBtoCS, transpileParams } from "../engines/pistonRunner";
import { createOutputBuffer } from "../engines/outputBuffer";
import { createWorkerHost } from "../engines/workerHost";
import { LIMITS, TRUNCATED_NOTICE } from "../engines/limits";
import { runCode } from "../engines/runner";
import { isLanguageId } from "../languages";
import type { Chapter } from "../content/types";
import updates from "../../content-updates.json";

const text = { "zh-TW": "a", en: "a" };
const lesson = { id: "l1", title: text, content: text, defaultCode: "" };

const elapsed = (fn: () => void) => {
  const start = performance.now();
  fn();
  return performance.now() - start;
};

afterEach(() => vi.useRealTimers());

describe("外部內容驗證", () => {
  it("拒絕結構錯誤的根物件", () => {
    for (const bad of [null, 1, "x", [], {}, { version: 1, languages: {} }]) {
      expect(parseDynamicContent(bad)).toBeNull();
    }
  });

  it("丟棄惡意或殘缺的章節與課程", () => {
    const parsed = parseDynamicContent({
      version: "1",
      languages: {
        constructor: [{ id: "x", title: text, lessons: [lesson] }],
        python: [
          { id: "../../evil", title: text, lessons: [lesson] },
          { id: "bad", title: text, lessons: "nope" },
          { id: "ok", title: text, lessons: [lesson, { id: "broken" }, null] },
        ],
      },
    });
    expect(Object.keys(parsed!.languages)).toEqual(["python"]);
    expect(parsed!.languages.python!.map((c) => c.id)).toEqual(["ok"]);
    expect(parsed!.languages.python![0].lessons).toHaveLength(1);
  });

  it("現有 content-updates.json 全數通過驗證（不遺失課程）", () => {
    const count = (languages: Record<string, { lessons: unknown[] }[]>) =>
      Object.values(languages).flat().reduce((sum, c) => sum + c.lessons.length, 0);
    const parsed = parseDynamicContent(updates);
    expect(count(parsed!.languages as never)).toBe(count(updates.languages as never));
  });

  it("網址中的語言代碼只接受白名單", () => {
    for (const bad of ["constructor", "__proto__", "toString", "", undefined]) {
      expect(isLanguageId(bad)).toBe(false);
    }
    expect(isLanguageId("python")).toBe(true);
  });
});

describe("資源上限", () => {
  it("過長的程式碼直接拒絕", async () => {
    const result = await runCode("c", "x".repeat(LIMITS.maxCodeChars + 1));
    expect(result.error).toContain("too long");
  });

  it("輸出超過上限時截斷", () => {
    let out = "";
    const buffer = createOutputBuffer((chunk) => (out += chunk), 10);
    for (let i = 0; i < 1000; i++) buffer.write("abcdef");
    buffer.flush();
    expect(out).toBe("abcdefabcd" + TRUNCATED_NOTICE);
  });

  it("Worker 逾時會被終止並回報錯誤，之後仍可執行", async () => {
    vi.useFakeTimers();
    const terminate = vi.fn();
    const createWorker = vi.fn(() => {
      const worker = { onmessage: null as ((e: unknown) => void) | null, onerror: null, terminate, postMessage() {} };
      queueMicrotask(() => worker.onmessage?.({ data: { type: "ready" } }));
      return worker as unknown as Worker;
    });
    const run = createWorkerHost({ createWorker, execTimeoutMs: 100, reuse: true });
    for (let i = 1; i <= 2; i++) {
      const pending = run("while(true){}");
      await vi.advanceTimersByTimeAsync(101);
      expect((await pending).error).toContain("timed out");
      expect(terminate).toHaveBeenCalledTimes(i);
    }
    expect(createWorker).toHaveBeenCalledTimes(2);
  });
});

describe("效能回歸", () => {
  it("VB 轉譯器遇到長空白 / 長識別字不會多項式回溯", () => {
    const pad = " ".repeat(30_000);
    const ms = elapsed(() => {
      transpileVBtoCS(`If${pad}x`);
      transpileVBtoCS(`ElseIf${pad}x`);
      transpileVBtoCS(`For i =${pad}x`);
      transpileVBtoCS(`If a${pad}b Then`);
      transpileParams("a".repeat(30_000));
    });
    expect(ms).toBeLessThan(500);
  });

  it("mergeChapters 在大量章節下維持線性", () => {
    const make = (prefix: string): Chapter[] =>
      Array.from({ length: 20_000 }, (_, i) => ({ id: prefix + i, title: text, lessons: [lesson] }));
    const a = make("s");
    const b = make("d");
    expect(elapsed(() => mergeChapters(a, b))).toBeLessThan(500);
  });
});
