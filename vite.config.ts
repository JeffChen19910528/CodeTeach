import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import csp from "./csp.json";

const toPolicy = (omit: string[] = []) =>
  Object.entries(csp)
    .filter(([name]) => !omit.includes(name))
    .map(([name, value]) => `${name} ${value}`)
    .join("; ");

const securityHeaders = {
  "Content-Security-Policy": toPolicy(),
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
};

// 只在正式 build 注入 CSP meta（開發模式的 HMR 需要 inline script）
const cspMeta = (): Plugin => ({
  name: "csp-meta",
  apply: "build",
  transformIndexHtml: () => [
    {
      tag: "meta",
      attrs: { "http-equiv": "Content-Security-Policy", content: toPolicy(["frame-ancestors"]) },
      injectTo: "head-prepend",
    },
  ],
});

// @ts-expect-error process is a nodejs global
const host = process.env.TAURI_DEV_HOST;

export default defineConfig(async () => ({
  plugins: [react(), tailwindcss(), cspMeta()],
  worker: { format: "es" as const },
  preview: { headers: securityHeaders },
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
    host: host || false,
    hmr: host ? { protocol: "ws", host, port: 1421 } : undefined,
    watch: { ignored: ["**/src-tauri/**"] },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
  },
}));
