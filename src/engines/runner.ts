import type { LanguageId, RunResult } from "./types";
import { runWithPiston } from "./pistonRunner";
import { runR } from "./rRunner";
import { LIMITS } from "./limits";
import { createWorkerHost } from "./workerHost";
import { createJsWorker, createPythonWorker } from "./workerFactory";

// 使用者程式一律在 Worker 中執行：碰不到 DOM、localStorage、Tauri IPC，且可強制終止
const runJavaScript = createWorkerHost({
  createWorker: createJsWorker,
  execTimeoutMs: LIMITS.jsTimeoutMs,
  reuse: false,
});

const runPython = createWorkerHost({
  createWorker: createPythonWorker,
  execTimeoutMs: LIMITS.pythonTimeoutMs,
  reuse: true,
});

// ── Dispatcher ───────────────────────────────────────────────────────────────
// JS / Python / R → 瀏覽器內執行（JS 原生、Python / R 為 WASM）
// 其他語言 → Wandbox API (free, no install needed)

export async function runCode(lang: LanguageId, code: string): Promise<RunResult> {
  if (code.length > LIMITS.maxCodeChars) {
    return {
      output: "",
      error: `程式碼過長（上限 ${LIMITS.maxCodeChars} 字元） / Code too long (max ${LIMITS.maxCodeChars} characters).`,
    };
  }
  switch (lang) {
    case "javascript":
      return runJavaScript(code);
    case "python":
      return runPython(code);
    case "r":
      return runR(code);
    default:
      return runWithPiston(lang, code);
  }
}
