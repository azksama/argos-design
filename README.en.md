# Argos Design

**Local UI design and prototyping for Windows and Linux · Experimental macOS build** · [Français](README.md) · [Stable 0.5.0](https://github.com/azksama/argos-design/releases/tag/v0.5.0) · [Beta 0.12.0-beta.1](https://github.com/azksama/argos-design/releases/tag/v0.12.0-beta.1) · [Plugin SDK](sdk/README.en.md)

![Three editable festival posters on the Argos Design canvas](media/nuances.png)

Argos Design is a desktop editor for multi-page interface design. Work with independent artboards, reusable components, variables and interactive prototypes. Import compatible `.pen` files, keep the original and save a separate `.ads` document. A Rust engine powers the desktop editor, CLI and local MCP server.

## Try 0.12.0-beta.1

[Windows x64 installer](https://github.com/azksama/argos-design/releases/download/v0.12.0-beta.1/Argos-Design-0.12.0-beta.1-Windows-x64-Setup.exe) · [Debian](https://github.com/azksama/argos-design/releases/download/v0.12.0-beta.1/Argos-Design-0.12.0-beta.1-Linux-amd64.deb) · [Portable Linux](https://github.com/azksama/argos-design/releases/download/v0.12.0-beta.1/Argos-Design-0.12.0-beta.1-Linux-x64.tar.gz) · [Experimental macOS](https://github.com/azksama/argos-design/releases/download/v0.12.0-beta.1/Argos-Design-0.12.0-beta.1-macOS-universal.zip)

The editor now hosts a Rust MCP server. Open your design and copy the configuration from **Paramètres → CLI et MCP**. Your agent can read and edit layers in batches, consult 35 built-in guides and look for the design skills you have installed in your client and project.

Save your work and close Argos before running the Windows installer. The macOS build is cross-compiled and ad hoc signed, with no native Mac test or notarization. See the [release notes and SHA-256 hashes](versions/0.12.0-beta.1.md) in French.

## Install stable 0.5.0

| Platform | Download | Requirements |
| --- | --- | --- |
| Windows x64 | [ZIP](https://github.com/azksama/argos-design/releases/download/v0.5.0/Argos-Design-0.5.0-Windows-x64.zip) | Extract the entire archive to a writable folder and keep both executables together. Open `argos-design.exe`. Requires Microsoft Edge WebView2. |
| Debian 12 amd64 | [DEB](https://github.com/azksama/argos-design/releases/download/v0.5.0/Argos-Design-0.5.0-Linux-amd64.deb) | Use your software manager, then open Argos Design from the Graphics menu. Examples are in `/usr/share/argos-design/examples/`. |
| Linux x64 | [Portable archive](https://github.com/azksama/argos-design/releases/download/v0.5.0/Argos-Design-0.5.0-Linux-x64.tar.gz) | Run `./argos-design` from the extracted directory. Requires GTK 3 and WebKitGTK 4.1. |
| macOS 12+ · experimental | [Intel and Apple Silicon](https://github.com/azksama/argos-design/releases/download/v0.5.0/Argos-Design-0.5.0-macOS-universal.zip) | Cross-compiled, with an ad hoc signature. No native Mac test, Developer ID signature or notarization. macOS may block the app. |

Check your package against the [SHA-256 hashes](versions/0.5.0.md). Windows x64 supports automatic updates. Install new releases manually on other systems. Keep an uncompressed `.ads` copy if you share work with 0.4.0 users.

## Try the samples

1. Open `Nuances.ads` with **Ctrl + O**. Press **Ctrl + Shift + Enter** to play. Select a poster image to open the programme. Choose **Mon billet** to view the corresponding mobile ticket. Press **Esc** to return to the editor.
2. Open `Alpes.ads` and hold **Ctrl** while dragging the sun. The artwork follows your pointer. Press **Esc** to cancel during the gesture or **Ctrl + Z** to undo it after release.
3. Use **Ctrl + K** to search and **Shift + A** to open advanced tools. Try the pen with **P**, design review with **Ctrl + Alt + I** and the timeline with **Shift + T**. The desktop interface is in French.

## Integrations

- **CLI** runs commands on local files. Try `.\argos.exe inspect --in .\Nuances.ads` in PowerShell. Use `.\argos.exe --help` to list commands.
- **MCP** uses standard input and output. Start `.\argos.exe mcp --live --root .` from the folder containing the sample and open it in the desktop app. A compatible client can request a proposed change, show a comparison and wait for approval. Data returned to an external agent may be sent to that agent’s model.
- **Models** can propose changes across multiple artboards with **Ctrl + J**. Check your provider, permissions and costs first. The built-in rules and local audits run without a hosted model.
- **Animation** exports video and GIF with FFmpeg and FFprobe on your PATH. Lottie export uses embedded images with animated transforms, without audio.
- **Code export** generates projects for React, React with Tailwind CSS, Vue, Jetpack Compose and Flutter. Component sync supports recognized literal values. Complex rendering can use raster assets. Add application logic and test on target devices before shipping.
- **Community plugins** use QuickJS, Markdown guides or explicitly approved native processes. Treat native plugins as installed software. [Read the SDK](sdk/README.en.md) before enabling them.
- **Windows x64 updates** use this repository’s GitHub Releases. Choose **Paramètres → Mises à jour** to check your channel. Bêta also accepts newer prereleases. Downloads are checked against an Ed25519-signed manifest and installed on clean exit. [Verification details](docs/versions.md) are available in French.

The editor works locally without an Argos account. Remote web imports and optional image providers use the network. External providers may charge for their services. Video playback depends on system and webview codecs. Share temporary prototype URLs only on trusted local networks. Document compatibility depends on fonts, supported effects and available assets.

This public repository distributes compiled releases, documentation and SDK interfaces. The editor source is private. [Report an issue](https://github.com/azksama/argos-design/issues/new) with a minimal, non-sensitive example.
