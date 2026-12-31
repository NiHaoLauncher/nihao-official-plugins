# NiHao official modules

The official source of game modules and themes for [NiHao Launcher](https://github.com/NiHaoLauncher/nihao-launcher).
The launcher reads `nihao-source.json` from here and downloads the files from this repository's releases.

| Path | What it is |
|---|---|
| `nihao-source.json` | What this source offers. |
| `<id>/` | One game module: a Rust crate, its UI in `ui/`, translations in `lang/`. |

## Build

The Rust side takes the launcher's `modules-common` from its repository. The UI uses the launcher's `src-shared` by
path, so a whole module is built inside the launcher's repository, where this one is the submodule
`plugin-sources`:

```
git clone --recurse-submodules https://github.com/NiHaoLauncher/nihao-launcher
```

The launcher's `DOCUMENTATION/general/build-and-run.md` has the commands, and
`DOCUMENTATION/general/sources.md` describes `nihao-source.json`, tags and the zips.
