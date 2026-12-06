import { useRef, useState } from "react";
import { runCode } from "../engines/runner";
import type { LanguageId, RunResult } from "../engines/types";

/**
 * 以 contextKey（課程或語言）區分執行狀態：
 * 切換畫面後，舊的執行結果不會顯示在新畫面上。
 */
export function useCodeRunner(contextKey: string) {
  const [state, setState] = useState<{ key: string; result: RunResult | null } | null>(null);
  const latest = useRef(0);

  async function run(lang: LanguageId, code: string) {
    const id = ++latest.current;
    setState({ key: contextKey, result: null });
    let result: RunResult;
    try {
      result = await runCode(lang, code);
    } catch (e) {
      result = { output: "", error: String(e) };
    }
    if (id === latest.current) setState({ key: contextKey, result });
  }

  const current = state?.key === contextKey ? state : null;
  return { result: current?.result ?? null, isRunning: current !== null && current.result === null, run };
}
