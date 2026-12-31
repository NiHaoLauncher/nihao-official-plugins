/** Tauri IPC replacement for the standalone design harness (vite.harness.config.ts aliases
 *  `@tauri-apps/api/tauri` here). Any `call_module` goes to the mock in ../mock.ts. */
import { mockCallModule } from "../mock";

export async function invoke<T = any>(cmd: string, args?: any): Promise<T> {
  if (cmd === "call_module") return mockCallModule(args?.method, args?.args) as T;
  return undefined as T;
}
