import { executeJavaScript } from "../engines/jsSandbox";
import type { WorkerMessage } from "../engines/workerProtocol";

/** 模擬 js.worker 的訊息協定（僅供測試） */
export class FakeJsWorker {
  onmessage: ((event: { data: WorkerMessage }) => void) | null = null;
  onerror: ((event: { message: string }) => void) | null = null;

  constructor() {
    queueMicrotask(() => this.emit({ type: "ready" }));
  }

  postMessage({ code }: { code: string }) {
    void executeJavaScript(code, (chunk) => this.emit({ type: "output", chunk })).then((error) =>
      this.emit({ type: "done", error }),
    );
  }

  terminate() {
    this.onmessage = null;
  }

  private emit(data: WorkerMessage) {
    this.onmessage?.({ data });
  }
}
