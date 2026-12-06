import { LIMITS, timeoutMessage, truncateOutput } from "./limits";
import type { RunResult } from "./types";

// 固定版本（勿使用 /latest/，避免上游變動直接進入使用者環境）
const WEBR_URL = "https://webr.r-wasm.org/v0.6.1/webr.mjs";

interface WebR {
  init: () => Promise<unknown>;
  evalRString: (code: string) => Promise<string>;
  close: () => void;
}

let runtime: Promise<WebR> | null = null;

async function loadWebR(): Promise<WebR> {
  const { WebR } = await import(/* @vite-ignore */ WEBR_URL);
  const webR: WebR = new WebR();
  await webR.init();
  return webR;
}

function getWebR(): Promise<WebR> {
  runtime ??= loadWebR().catch((e) => {
    runtime = null;
    throw e;
  });
  return runtime;
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(timeoutMessage(ms))), ms);
    promise.then(resolve, reject).finally(() => clearTimeout(timer));
  });
}

export async function runR(code: string): Promise<RunResult> {
  let webR: WebR | null = null;
  try {
    webR = await withTimeout(getWebR(), LIMITS.runtimeLoadTimeoutMs);
    const result = await withTimeout(
      webR.evalRString(`paste(capture.output({\n${code}\n}), collapse="\\n")`),
      LIMITS.rTimeoutMs,
    );
    return { output: truncateOutput(result), error: null };
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    if (webR && message === timeoutMessage(LIMITS.rTimeoutMs)) {
      webR.close();
      runtime = null;
    }
    return { output: "", error: message };
  }
}
