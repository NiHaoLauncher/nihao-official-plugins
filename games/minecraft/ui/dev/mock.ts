/**
 * Mock backend for the standalone design harness: `call_module` answers from here instead of from
 * Rust. Only what the pages under test read (instances list, config, assets, permissions,
 * screenshots, launch log). Unknown methods reject, so a page shows its error state instead of
 * silently rendering nothing.
 */
import type { ModpackEntry, ModpackProfile } from "../src/pages/types";

const asset = (path: string) => `${location.origin}/${path.replace(/^\/?/, "")}`;
const BANNER = asset("/src/assets/minecraft/banner.png");
const ICON = asset("/src/assets/minecraft/icon.png");

function profile(p: Partial<ModpackProfile> & { display_name: string }): ModpackProfile {
  return {
    version_id: "1.21.4",
    core: "FABRIC",
    loader_version: "0.16.9",
    max_ram: 4096,
    min_ram: 2048,
    use_custom_ram: false,
    java_path: null,
    jvm_arguments: "",
    icon: null,
    banner: null,
    pack: null,
    downloaded: false,
    play_secs: 0,
    last_played: null,
    source: null,
    ...p,
  } as ModpackProfile;
}

export const INSTANCES: ModpackEntry[] = [
  {
    name: "aurora",
    icon_data: ICON,
    banner_data: BANNER,
    nihao_client: true,
    profile: profile({
      display_name: "Aurora SMP",
      play_secs: 26 * 3600,
      last_played: Math.floor(Date.now() / 1000) - 7200,
      pack: { id: "aurora", name: "Aurora SMP", build: 14 },
      downloaded: true,
      source: { service: "modrinth", project_id: "aurora", version_id: "v14", version_number: "1.4.2", name: "Aurora SMP" },
    }),
  },
  {
    name: "winter",
    icon_data: ICON,
    banner_data: null,
    profile: profile({
      display_name: "Winter Fortress",
      version_id: "1.20.1",
      core: "NEOFORGE",
      loader_version: "21.1.80",
      play_secs: 9 * 3600,
      last_played: Math.floor(Date.now() / 1000) - 86400 * 5,
      pack: { id: "winter", name: "Winter Fortress", build: 3 },
      downloaded: true,
    }),
  },
  {
    name: "vanilla",
    icon_data: null,
    banner_data: null,
    profile: profile({
      display_name: "Vanilla 1.21",
      core: "VANILLA",
      loader_version: null,
      play_secs: 3 * 3600,
      last_played: Math.floor(Date.now() / 1000) - 86400 * 21,
    }),
  },
  {
    name: "testbed",
    icon_data: null,
    banner_data: null,
    profile: profile({
      display_name: "Testbed (dev)",
      version_id: "1.21.1",
      core: "FORGE",
      loader_version: "52.0.1",
      play_secs: 0,
    }),
  },
];

const ONLINE = [
  { id: "aurora", name: "Aurora SMP", visibility: "public", latest_build: 14, is_owner: true, icon_data_uri: ICON, banner_data_uri: BANNER },
  { id: "winter", name: "Winter Fortress", visibility: "public", latest_build: 3, is_owner: false, icon_data_uri: ICON, banner_data_uri: null },
  { id: "stone", name: "Stone Age", visibility: "invite", latest_build: 1, is_owner: false, icon_data_uri: null, banner_data_uri: null },
];

const CONFIG = {
  defaultPath: "C:/Users/demo/.nihao/minecraft",
  background: BANNER,
  settingsFields: [
    { key: "ram", label: "RAM", type: "slider", defaultValue: 4096 },
    { key: "java", label: "Java", type: "text", defaultValue: "" },
  ],
};

const SCREENSHOTS = ["2024-11-02_18.31.04.png", "2024-11-02_19.02.15.png", "2024-10-28_21.14.55.png"]
  .map((file, i) => ({ instance: "aurora", file, modified: Date.now() / 1000 - i * 3600 }));

export async function mockCallModule(method: string, args: any = {}): Promise<any> {
  // `?empty` renders the empty states (no instances, no screenshots) for design review.
  const empty = new URLSearchParams(location.search).has("empty");
  // A little latency so loading states are visible while designing them.
  await new Promise((r) => setTimeout(r, 40));
  switch (method) {
    case "get_modpacks": return empty ? [] : INSTANCES;
    case "list_online_modpacks": return ONLINE;
    case "get_config": return CONFIG;
    case "get_modpack_permissions": return { can_view: true, can_create: true };
    case "get_asset": return { url: asset(`/src/assets/${args?.path ?? ""}`) };
    case "get_install_status": return null;
    case "list_screenshots": return empty ? [] : SCREENSHOTS;
    case "get_launch_log": return {
      log: [
        "[12:00:01] [main/INFO]: Loading Minecraft 1.21.4 with Fabric Loader 0.16.9",
        "[12:00:03] [main/INFO]: Loading 214 mods:",
        "[12:00:04] [main/INFO]: Setting user: Bohdan",
        "[12:00:06] [Render thread/INFO]: Backend library: LWJGL version 3.3.3",
        "[12:00:11] [Render thread/INFO]: OpenAL initialized on device Speakers",
        "[12:00:14] [Render thread/INFO]: Sound engine started",
      ],
      running: false,
    };
    case "get_nihao_client_status": return { installed: true, up_to_date: true, version: "0.0.93" };
    case "list_play_targets": return {
      worlds: [{ folder: "New World", icon: null }, { folder: "Fortress", icon: null }],
      servers: [{ name: "mc.nihao.gg", ip: "mc.nihao.gg", icon: null }],
    };
    case "ping_server": return { online: true, players: 12, max: 100 };
    case "get_profiles": return { profiles: [{ id: "p1", name: "Bohdan", service: "elyby" }], defaultProfileId: "p1" };
    case "list_content_services": return [{ id: "modrinth", name: "Modrinth" }, { id: "curseforge", name: "CurseForge" }];
    case "list_content_categories": return [];
    case "list_modpack_versions": return [];
    case "get_modpack_manifest": return { files: [] };
    case "get_skin": return null;
    case "get_screenshot": return asset("/src/assets/minecraft/banner.png");
    default: throw new Error(`harness: ${method} is not mocked`);
  }
}
