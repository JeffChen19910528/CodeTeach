import { createOutputBuffer } from "./outputBuffer";
import type { WorkerMessage } from "./workerProtocol";

const PYODIDE_BASE = "https://cdn.jsdelivr.net/pyodide/v0.27.3/full/";

interface PyProxy {
  destroy: () => void;
}
interface Pyodide {
  runPythonAsync: (code: string, options?: { globals: PyProxy }) => Promise<unknown>;
  runPython: (code: string) => unknown;
  toPy: (value: Record<string, unknown>) => PyProxy;
  setStdout: (options: { write: (bytes: Uint8Array) => number }) => void;
  setStderr: (options: { write: (bytes: Uint8Array) => number }) => void;
}

const post = (msg: WorkerMessage) => self.postMessage(msg);

async function load(): Promise<Pyodide> {
  const { loadPyodide } = await import(/* @vite-ignore */ `${PYODIDE_BASE}pyodide.mjs`);
  return loadPyodide({ indexURL: PYODIDE_BASE });
}

const runtime = load();
runtime.then(
  () => post({ type: "ready" }),
  (e) => post({ type: "done", error: `Python runtime failed to load: ${e instanceof Error ? e.message : e}` }),
);

self.onmessage = async (event: MessageEvent<{ code: string }>) => {
  let error: string | null = null;
  const buffer = createOutputBuffer((chunk) => post({ type: "output", chunk }));
  try {
    const pyodide = await runtime;
    const decoder = new TextDecoder();
    const stream = {
      write: (bytes: Uint8Array) => {
        buffer.write(decoder.decode(bytes, { stream: true }));
        return bytes.length;
      },
    };
    pyodide.setStdout(stream);
    pyodide.setStderr(stream);
    // 每次執行使用全新的全域命名空間，避免前一次的變數殘留
    const globals = pyodide.toPy({ __name__: "__main__" });
    try {
      await pyodide.runPythonAsync(event.data.code, { globals });
    } finally {
      pyodide.runPython("import sys; sys.stdout.flush(); sys.stderr.flush()");
      globals.destroy();
    }
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
  }
  buffer.flush();
  post({ type: "done", error });
};
