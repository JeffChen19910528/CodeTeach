export type WorkerMessage =
  | { type: "ready" }
  | { type: "output"; chunk: string }
  | { type: "done"; error: string | null };
