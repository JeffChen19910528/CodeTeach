export const createJsWorker = () =>
  new Worker(new URL("./js.worker.ts", import.meta.url), { type: "module" });

export const createPythonWorker = () =>
  new Worker(new URL("./python.worker.ts", import.meta.url), { type: "module" });
