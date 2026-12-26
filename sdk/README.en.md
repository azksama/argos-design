# Build an Argos Design extension

**API 1 · Windows x64, Argos Design 0.4.0 or later** · [Français](README.md) · [API types](argos.d.ts) · [Manifest schema](plugin.schema.json)

Create editable layers, import media or structured files, inspect a selection, generate a themed report, export a file or add Markdown guides to the local MCP catalog. Use synchronous JavaScript in QuickJS, or opt into an external process for local models, other languages and network services.

## Try a complete plugin

Open PowerShell in the folder containing `argos.exe`. Choose unused output names.

```powershell
.\argos.exe plugin new .\hello
.\argos.exe plugin check .\hello
.\argos.exe plugin pack .\hello --out .\hello.argosplugin
.\argos.exe plugin install .\hello.argosplugin
.\argos.exe plugin run studio.mon-plugin note --out .\hello.ads
.\argos-design.exe .\hello.ads
```

Edit `plugin.json` and `index.js` in `hello`. Change the ID before sharing. Reload your code with `plugin install .\hello --replace`. Remove the initial plugin using `plugin remove studio.mon-plugin`. In the desktop app, drop an `.argosplugin` onto the window, review its permissions and fingerprint, then use **Ctrl + K**. Changes are staged for review. Users can inspect the difference, accept or reject the batch and undo accepted edits.

## What an extension receives

Point your editor to [plugin.schema.json](plugin.schema.json) and add [argos.d.ts](argos.d.ts) to your authoring project. Only files listed in the manifest are packaged. A `quickjs` entry file runs synchronously with a global `argos` object. It has no DOM, Node.js modules, network access or file APIs. The document is a snapshot. Mutations queue operations and become visible after the command finishes.

- Read `argos.command`, `origin`, `page` and `values`. Declare fields with types `text`, `textarea`, `number`, `select`, `boolean`, `color` and `file`.
- `document.read` gives you `selection`, `bounds`, `document`, `get(id)`, `selected()` and `layers()`. `document.write` lets you call `insert`, `update`, `copy`, `move`, `replace`, `remove` and `variables`. With write access alone you can insert into the active page.
- `media.read` requires document read access. `media[id]` contains the selected file. `media.write` requires document write access to use `mediaLayer(file, position, parent)`. Convert bytes with `bytes` and `encode`.
- `file.open` enables the user file picker. In the CLI use `--field name=path`. `file.save` allows a suggested output using `save({name,text})` or `save({name,base64})`. In the CLI specify `--export`. `storage` enables `remember(json)` and `storage`. This private state can be saved before document approval.
- Return text via `report` and themed controls with `panel`. Allowed block types are `heading`, `text`, `code`, `stat`, `colors` and `action`. An action opens another command from the same package.
- A `skill` package lists Markdown files in `skills` and has no commands, permissions or entry file. Individual Markdown files can also be installed. Guides appear under `plugins/<id>/<file>`.

## Native mode

Use `runtime` values `node`, `python` or `executable` with the `native` permission. Native code runs with the user's account privileges, including file and network access. Only use trusted code. Installation and every launch require explicit approval. CLI users must pass `--allow-native` twice, once when installing and once when running the command.

The child process runs in a temporary directory containing the declared files. It reads a single UTF-8 JSON `Argos.Request` from stdin and must return a single JSON `Argos.Response` on stdout. Write diagnostics to stderr and exit with code 0 on success. A Node.js or Python 3 interpreter must be available for the respective modes.

API limits include 48 MiB of decoded package data, 256 files, 1 MiB per guide and QuickJS source, 80 commands per package, 32 fields per command, 2,000 operations per batch, 8 seconds and 192 MiB for QuickJS, 60 seconds for an external process, 12 MiB per file input, 12 MiB of selection media across up to 50 layers, 32 MiB for an output file, and 1 MiB each for a report and private state.

## Working examples

- [Palette](examples.md#nuancier) extracts colors, creates variables and exports CSS.
- [Captions](examples.md#sous-titres) imports SRT and WebVTT into editable boards.
- [Media](examples.md#atelier-multimédia) imports and extracts media and draws PCM WAV waveforms.
- [Measurements](examples.md#mesures) uses Node.js to measure selected layers and export JSON.

Share the packaged `.argosplugin` with its SHA-256 digest, license, dependencies and permission rationale. A digest identifies a file. Verify the publisher separately.
