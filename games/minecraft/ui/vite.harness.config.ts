/**
 * Design harness dev server (not part of any build):
 *
 *   npm run dev:ui
 *
 * Serves dev/harness.html — the real module pages with a mocked backend, for looking at and
 * measuring the UI outside the launcher. The @tauri-apps/* modules are aliased to dev/stubs/*,
 * because the pages talk to Rust through them.
 */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: __dirname,
  plugins: [
    react(),
    svgr({ svgrOptions: { icon: true, replaceAttrValues: { "#000": "currentColor", "#000000": "currentColor" } } }),
  ],
  resolve: {
    alias: [
      { find: "@shared", replacement: path.resolve(__dirname, "../../../../src-shared") },
      { find: "@tauri-apps/api/tauri", replacement: path.resolve(__dirname, "dev/stubs/tauri.ts") },
      { find: /^@tauri-apps\/api\/(shell|dialog|event|window|app)$/, replacement: path.resolve(__dirname, "dev/stubs/api.ts") },
    ],
  },
  server: { port: 1421, strictPort: true, host: "localhost" },
  define: { "process.env": {} },
});
