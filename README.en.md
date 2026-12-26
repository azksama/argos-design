# Argos Design

**Local UI design and prototyping for Windows x64** · [Français](README.md) · [Latest stable release](https://github.com/azksama/argos-design/releases/latest) · [Plugin SDK](sdk/README.en.md)

![Three editable festival posters on the Argos Design canvas](media/nuances.png)

Argos Design is a desktop editor for multi-page interface design. Work with independent artboards, reusable components, variables and interactive prototypes. Import compatible `.pen` files, keep the original and save a separate `.ads` document. A Rust engine powers the desktop editor, CLI and local MCP server.

## Start here

1. Extract the [Windows x64 ZIP](https://github.com/azksama/argos-design/releases/download/v0.4.0/Argos-Design-0.4.0-Windows-x64.zip) into a writable folder. Keep `argos-design.exe` and `argos.exe` together. The desktop app uses Microsoft Edge WebView2.
2. Start `argos-design.exe` and open `Nuances.ads` with **Ctrl + O**. The sample contains seven artboards across three pages.
3. Press **Ctrl + Shift + Enter** to play. Select a poster image to open the programme. Choose **Mon billet** to view the corresponding mobile ticket. Press **Esc** to return to the editor.
4. Use **Ctrl + K** to find commands. **I** opens the offline icon picker and **Tab** hides the editor controls. The desktop interface is in French.

## Integrations

- **CLI** runs commands on local files. Try `.\argos.exe inspect --in .\Nuances.ads` in PowerShell. Use `.\argos.exe --help` to list commands.
- **MCP** uses standard input and output. Start `.\argos.exe mcp --live --root .` from the folder containing the sample and open it in the desktop app. A compatible client can request a proposed change, show a comparison and wait for approval. Data returned to an external agent may be sent to that agent’s model.
- **Code export** generates starting points for React, Tailwind CSS, Jetpack Compose and Flutter. Complex rendering can use raster assets. Add application logic and test on target devices before shipping.
- **Community plugins** use QuickJS, Markdown guides or explicitly approved native processes. Treat native plugins as installed software. [Read the SDK](sdk/README.en.md) before enabling them.
- **Updates** use this repository’s GitHub Releases. Choose **Paramètres → Mises à jour**. Stable is the default. Bêta also accepts newer prereleases. Downloads are checked against an Ed25519-signed manifest and installed on clean exit. [Verification details](docs/versions.md) are available in French.

The editor works locally without an Argos account. Remote web imports and optional image providers use the network. External providers may charge for their services. Video playback depends on WebView2 codecs. Document compatibility depends on fonts, supported effects and available assets.

This public repository distributes compiled releases, documentation and SDK interfaces. The editor source is private. [Report an issue](https://github.com/azksama/argos-design/issues/new) with a minimal, non-sensitive example.
