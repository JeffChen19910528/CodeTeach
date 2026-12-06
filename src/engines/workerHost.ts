import { LIMITS, timeoutMessage } from "./limits";
import type { WorkerMessage } from "./workerProtocol";
import type { RunResult } from "./types";

interface Options {
  createWorker: () => Worker;
  execTimeoutMs: number;
  loadTimeoutMs?: number;
  /** true：成功執行後保留 Worker（避免重複載入大型執行環境） */
  reuse: boolean;
}

/**
 * 管理執行用 Worker：同一時間只跑一個工作（依序排隊），
 * 逾時即 terminate，下次執行再建立新的。
 */
export function createWorkerHost({
  createWorker,
  execTimeoutMs,
  loadTimeoutMs = LIMITS.runtimeLoadTimeoutMs,
  reuse,
}: Options) {
  let idle: Worker | null = null;
  let queue: Promise<unknown> = Promise.resolve();

  function execute(code: string): Promise<RunResult> {
    return new Promise((resolve) => {
      const warm = idle;
      idle = null;
      const worker = warm ?? createWorker();
      const chunks: string[] = [];
      let timer: ReturnType<typeof setTimeout>;

      const finish = (error: string | null, keep: boolean) => {
        clearTimeout(timer);
        worker.onmessage = null;
        worker.onerror = null;
        if (keep && reuse) idle = worker;
        else worker.terminate();
        resolve({ output: chunks.join(""), error });
      };

      const arm = (ms: number) => {
        clearTimeout(timer);
        timer = setTimeout(() => finish(timeoutMessage(ms), false), ms);
      };

      const start = () => {
        arm(execTimeoutMs);
        worker.postMessage({ code });
      };

      let started = false;
      worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
        const msg = event.data;
        if (msg.type === "ready" && !started) {
          started = true;
          start();
        } else if (msg.type === "output") {
          chunks.push(msg.chunk);
        } else if (msg.type === "done") {
          // 尚未 ready 就收到 done 代表載入失敗，丟棄此 Worker
          finish(msg.error, started);
        }
      };
      worker.onerror = (event) => finish(event.message || "Worker error", false);

      if (warm) {
        started = true;
        start();
      } else {
        arm(loadTimeoutMs);
      }
    });
  }

  return function run(code: string): Promise<RunResult> {
    const job = queue.then(() => execute(code));
    queue = job.catch(() => undefined);
    return job.catch((e) => ({ output: "", error: e instanceof Error ? e.message : String(e) }));
  };
}
