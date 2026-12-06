import { createOutputBuffer } from "./outputBuffer";

/** 在目前的全域環境執行使用者 JavaScript。正式環境只能在 Web Worker 內呼叫。 */
export async function executeJavaScript(
  code: string,
  send: (chunk: string) => void,
): Promise<string | null> {
  const buffer = createOutputBuffer(send);
  let hasOutput = false;
  const writeLine = (prefix: string, args: unknown[]) => {
    buffer.write((hasOutput ? "\n" : "") + prefix + args.map(String).join(" "));
    hasOutput = true;
  };

  const original = { log: console.log, info: console.info, warn: console.warn, error: console.error };
  console.log = console.info = console.warn = (...args: unknown[]) => writeLine("", args);
  console.error = (...args: unknown[]) => writeLine("[error] ", args);

  try {
    // eslint-disable-next-line no-new-func
    new Function(code)();
    // 讓已排入的 microtask / 0ms timer 有機會輸出
    await new Promise((resolve) => setTimeout(resolve, 0));
    return null;
  } catch (e) {
    return e instanceof Error ? e.message : String(e);
  } finally {
    Object.assign(console, original);
    buffer.flush();
  }
}
