import { LIMITS, TRUNCATED_NOTICE } from "./limits";

/**
 * 分批送出輸出：總量有上限，且最多每 flushMs 送一次，
 * 避免迴圈內大量 print 以訊息洪水灌爆主執行緒。
 */
export function createOutputBuffer(
  send: (chunk: string) => void,
  max: number = LIMITS.maxOutputChars,
  flushMs = 100,
) {
  let pending: string[] = [];
  let size = 0;
  let full = false;
  let lastFlush = 0;

  function flush() {
    if (!pending.length) return;
    send(pending.join(""));
    pending = [];
    lastFlush = Date.now();
  }

  function write(text: string) {
    if (full) return;
    if (size + text.length > max) {
      pending.push(text.slice(0, max - size), TRUNCATED_NOTICE);
      full = true;
      flush();
      return;
    }
    size += text.length;
    pending.push(text);
    if (Date.now() - lastFlush >= flushMs) flush();
  }

  return { write, flush };
}
