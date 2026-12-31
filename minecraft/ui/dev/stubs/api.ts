/** Harness stubs: the module UI imports @tauri-apps/api/* directly in a few places. */
export async function open(..._a: any[]): Promise<any> { return null; }
export async function save(..._a: any[]): Promise<any> { return null; }
export async function openDirectory(_path: string): Promise<string | string[] | null> { return null; }
export async function openFile(_opts?: any): Promise<any> { return null; }
export async function message(_msg: string, _opts?: any): Promise<void> {}
export async function listen(_event: string, _cb: (e: any) => void): Promise<() => void> { return () => {}; }
export async function emit(_event: string, _payload?: any): Promise<void> {}
