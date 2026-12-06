import { executeJavaScript } from "./jsSandbox";
import type { WorkerMessage } from "./workerProtocol";

const post = (msg: WorkerMessage) => self.postMessage(msg);

self.onmessage = async (event: MessageEvent<{ code: string }>) => {
  const error = await executeJavaScript(event.data.code, (chunk) => post({ type: "output", chunk }));
  post({ type: "done", error });
};

post({ type: "ready" });
