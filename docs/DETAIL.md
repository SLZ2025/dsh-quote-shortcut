# Design notes

`dsh-quote-shortcut` is a small Client-only bundle. It does not add a tool, a Host
route, a dependency, a network request, or saved state. Its job is to make the
native **Quote text / 引用文本** action reachable from the keyboard.

## Native quote flow

DeepSeek Harness already lets you select text in a reply and turn it into a
Markdown blockquote in the composer:

1. The selection opens the native quote action in the conversation UI.
2. The native quote component reads the selected text and calls the active
   composer's `inputActions.insertQuote(text)`.
3. When the insert succeeds, it clears the text selection and dismisses the
   floating action.

There is no shortcut registered for that action in DSH. This plugin adds one
without reimplementing the blockquote syntax or manipulating the composer DOM.

## Shortcut registration

`client.js` registers one shortcut through the public `shortcuts` service:

| Property | Value |
| --- | --- |
| Command id | `dsh-quote-shortcut.quote-selection` |
| Display label | `引用选中文本` (aliases include `quote`, `quote selection`, and `quote text`) |
| Default binding | `Alt+R` on Desktop for Windows, macOS, and Linux |
| Web binding | None by default; users can bind it in shortcut settings |
| Region | `page` |
| Allowed modals | None |

The shortcut is registered inside `ctx.effect`, so DSH removes it when the
plugin is disabled or reloaded. The visible label is deliberately Chinese in
this release because it matches the UI on which it was verified; English
aliases are present for searching and rebinding.

The resolver returns `pass` when a modal is open or no live quote selection
exists. In those cases other shortcuts continue to work normally. When a live
selection exists, the resolver returns `handled` and runs the quote action.

## The selection bridge

The shortcuts service cannot read a text selection by itself. The native quote
component receives the selection helpers and composer actions through a slot in
the conversation UI.

The plugin registers a second, invisible occupant in that same slot:

```js
ctx.slots.register({
  name: 'conversation.chat.selection-actions',
  id: 'dsh-quote-shortcut-bridge',
}, QuoteShortcutBridge)
```

DSH renders an occupant only while the native quote action is available. The
bridge therefore exists only when it can safely delegate to the native action.
Its `useEffect` stores the supplied callbacks in an in-memory set and removes
that entry on unmount. It renders `null` and adds no DOM node or styling.

When `Alt+R` runs:

1. Find the most recently mounted bridge whose `readText()` is non-null. Calls
   are guarded because a bridge can disappear between React's commit and its
   cleanup effect.
2. Read the text once more at activation time.
3. Call `inputActions.insertQuote(text)`.
4. Only when that native call returns `true`, call `clearSelection()` and
   `dismiss()`.

If no active composer accepts the quote, the selection and native action stay
untouched. The plugin never writes to the clipboard, uses `execCommand`, or
constructs Markdown itself.

## Rebinding and scope

The command is a normal configurable DSH shortcut. Open **Settings → Shortcuts**
(`Ctrl+/` on Windows) and search for `引用选中文本`, `quote`, or
`quote selection`. Recording a new binding, removing it, and restoring the
default all go through DSH's existing shortcut UI and user configuration.

The Desktop defaults are data in the plugin manifest. Only the Windows Desktop
path was exercised in a live app while preparing this release. The Web default
is intentionally absent because `Alt+R` is commonly reserved by browsers; Web
users can opt in through shortcut settings. The macOS and Linux desktop entries
use the same public APIs and key code but were not separately run on those
platforms.

## Verification

```powershell
npm test
```

`test/client-smoke.mjs` loads the browser module in a Node VM with stub React
and Cordis services. It covers command registration, default platform
bindings, modal pass-through, bridge mount/unmount, successful insertion,
refused insertion, null selection, and cleanup. `test/package-smoke.mjs`
checks the npm manifest, exports, packed-file list, and icon size.

Packaging is checked separately with `npm pack --dry-run --json`. The packed
package contains only the runtime files, locales, icon, README files, license,
and this note; tests are excluded.

## License

MIT
