/** 執行資源上限：避免無限迴圈、巨量輸出或超大程式碼拖垮 UI */
export const LIMITS = {
  /** 單次可執行的程式碼長度上限（字元） */
  maxCodeChars: 64 * 1024,
  /** 輸出長度上限（字元） */
  maxOutputChars: 100_000,
  jsTimeoutMs: 5_000,
  pythonTimeoutMs: 10_000,
  rTimeoutMs: 15_000,
  /** 首次下載並初始化 WASM 執行環境 */
  runtimeLoadTimeoutMs: 90_000,
  networkTimeoutMs: 30_000,
} as const;

export const TRUNCATED_NOTICE = "\n…[輸出過長，已截斷 / output truncated]";

export function truncateOutput(text: string, max: number = LIMITS.maxOutputChars): string {
  return text.length > max ? text.slice(0, max) + TRUNCATED_NOTICE : text;
}

export function timeoutMessage(ms: number): string {
  return `執行逾時（超過 ${ms / 1000} 秒），請檢查是否有無限迴圈。 / Execution timed out after ${ms / 1000}s.`;
}
