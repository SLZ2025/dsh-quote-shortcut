# dsh-quote-shortcut

English | [简体中文](README.zh.md)

Read the installation and usage guide in your language:
[English](docs/GUIDE.md) · [简体中文](docs/GUIDE.zh.md) · [日本語](docs/GUIDE.ja.md) ·
[Español](docs/GUIDE.es.md) · [Français](docs/GUIDE.fr.md) · [Deutsch](docs/GUIDE.de.md) ·
[Русский](docs/GUIDE.ru.md) · [Português (Brasil)](docs/GUIDE.pt.md)

Quote selected reply text with a keyboard shortcut in **DeepSeek Harness**.

DeepSeek Harness already shows **Quote text** when you select text in a reply.
This plugin brings that native action to the keyboard: select the text, press
`Alt+R`, and it is inserted into the composer as a quote. No copying, pasting,
or retyping.

## Install

The package is published on npm as `dsh-quote-shortcut`.

Open **Plugins** in DeepSeek Harness and install the bundle
`dsh-quote-shortcut@0.2.0`. If the client half is not active immediately,
refresh the page once.

For a local checkout, give the plugin installer this directory's absolute path
instead of the npm package name.

**Upgrading:** install `0.2.0`, then refresh the page once if the new version is
not active. The installation guide shown in the Plugins page follows the
current DSH interface language and falls back to English. The quote button,
`Alt+R` command, and saved shortcut bindings are unchanged.

## Use

1. Select text in a reply that shows the native quote action.
2. Press `Alt+R`.
3. The selected text becomes a Markdown quote in the active composer.

| Platform | Default |
| --- | --- |
| DeepSeek Harness Desktop on Windows | `Alt+R` |
| DeepSeek Harness Desktop on macOS | `Alt+R` |
| DeepSeek Harness Desktop on Linux | `Alt+R` |
| DeepSeek Harness in a Web profile | No default; bind it in settings |

When no text selection is available, or a modal is open, the shortcut is not
consumed and other actions keep working.

## Change the shortcut

Open **Settings → Shortcuts** (`Ctrl+/` on Windows), then search for
`引用选中文本`, `quote`, or `quote selection`. Select the command, record your
preferred key combination, and close settings. You can also remove the binding
or restore the default there.

The label shown in the shortcut list is currently `引用选中文本` in every UI
language. Its English aliases are searchable.

## Good to know

* **Native, not emulated.** The plugin calls DSH's own quote action and
  composer insertion path. It does not parse Markdown or touch the DOM.
* **Selection-aware.** If the selection has gone away or the composer refuses
  the quote, nothing is inserted and the selection stays intact.
* **Client-only and self-contained.** No Host code, extra dependencies,
  network requests, telemetry, clipboard access, or persistent storage.
* **Compatibility.** Declared for DSH `^0.3.0-rc.5 || ^0.4.0-rc.1` and verified
  interactively on Windows Desktop. The macOS and Linux defaults use the same
  public APIs but were not separately exercised on those systems.

## How it works

See [`docs/DETAIL.md`](docs/DETAIL.md) for the shortcut registration, the
invisible selection bridge, and the lifecycle and security notes.

In short: the plugin registers a configurable command with DSH's shortcut
service and a hidden React bridge in the existing selection-action slot. While
the native quote action is available, the bridge holds the native
`readText`, `clearSelection`, `dismiss`, and `inputActions` callbacks. On
`Alt+R`, the plugin calls `inputActions.insertQuote(text)`, then clears the
selection and dismisses the native action only if insertion succeeded.

## Development

```bash
npm test
npm pack --dry-run
```

The smoke suite covers command registration, platform defaults, modal
pass-through, bridge lifecycle, quote insertion, refused insertion, null
selection, cleanup, package metadata, and localized `meta.detail` guides.

## License

MIT

[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)
