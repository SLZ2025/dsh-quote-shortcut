# Quote selected text with a keyboard shortcut

Quote selected reply text with a keyboard shortcut in **DeepSeek Harness**.

DeepSeek Harness already offers its native quote action when you select text in
a reply. This plugin puts that action on the keyboard: select the text, press
`Alt+R`, and the selection is inserted into the active composer as a Markdown
quote. No copying, pasting, or retyping is needed.

## Requirements

- DeepSeek Harness with the Web client (the Desktop app includes it).
- Declared compatible with DSH `^0.3.0-rc.5 || ^0.4.0-rc.1`.

## Install

1. Open **Plugins** in DeepSeek Harness.
2. Install the bundle `dsh-quote-shortcut@0.2.0`.
3. If the client half is not active immediately, **refresh the page once**.

For local development, give the installer this directory's absolute path
instead of the npm package name.

## Use

1. Select text in a reply so the native quote action is available.
2. Press `Alt+R` in DeepSeek Harness Desktop on Windows, macOS, or Linux.
3. The selected text is inserted as a Markdown quote into the active composer.

In a browser-based Web profile there is no default binding; bind the command in
settings. When there is no usable text selection, or a modal is open, the
shortcut is not consumed and other actions keep working.

## Change the shortcut

Open **Settings → Shortcuts** (`Ctrl+/` on Windows), search for
`引用选中文本`, `quote`, or `quote selection`, select the command, and record
the key combination you want. You can also remove the binding or restore the
default there.

The command label is currently `引用选中文本` in every UI language; the English
aliases remain searchable.

## Good to know

- **Native, not emulated.** The plugin calls DSH's own quote action and composer
  insertion path. It does not parse Markdown, edit the composer DOM, or touch
  the clipboard.
- **Selection-aware.** If the selection has gone away or the composer refuses
  the quote, nothing is inserted and the selection stays intact.
- **Client-only and self-contained.** No Host routes, extra dependencies,
  network requests, telemetry, or persistent storage.
- **Verified on Windows Desktop.** The macOS and Linux defaults use the same
  public APIs but were not separately exercised on those systems.

For shortcut registration, the hidden selection bridge, and lifecycle notes,
see the
[technical details](https://github.com/SLZ2025/dsh-quote-shortcut/blob/main/docs/DETAIL.md)
and the [English README](https://github.com/SLZ2025/dsh-quote-shortcut/blob/main/README.md).
