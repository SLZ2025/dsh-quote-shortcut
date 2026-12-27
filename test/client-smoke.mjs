import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = fs.readFileSync(path.join(root, 'client.js'), 'utf8')

let loaded
vm.runInNewContext(source, {
  window: { __ModuleLoader__: { load(definition) { loaded = definition } } },
})
assert.equal(loaded.id, 'dsh-quote-shortcut')

let pendingCleanups = []
const React = {
  createElement() { throw new Error('the bridge must not render UI') },
  useEffect(effect) { pendingCleanups.push(effect()) },
}
const plugin = loaded.factory((name) => {
  assert.equal(name, 'react')
  return React
})
assert.deepEqual(Array.from(plugin.inject), ['slots', 'shortcuts'])

let command
let slot
let registrations = 0
const ctx = {
  effect(effect) { effect() },
  shortcuts: {
    register(definition) {
      registrations += 1
      command = definition
      return () => { command = undefined }
    },
  },
  slots: {
    inject(name, callback) {
      assert.equal(name, 'conversation.chat.selection-actions')
      callback()
    },
    register(options, component) {
      slot = { options, component }
      return () => { slot = undefined }
    },
  },
}
plugin.apply(ctx)
assert.equal(registrations, 1)
assert.equal(slot.options.name, 'conversation.chat.selection-actions')
assert.equal(slot.options.id, 'dsh-quote-shortcut-bridge')
assert.equal(command.id, 'dsh-quote-shortcut.quote-selection')
assert.deepEqual(
  JSON.parse(JSON.stringify(command.defaults['desktop:windows'])),
  { code: 'KeyR', modifiers: ['alt'] },
)
assert.equal(command.defaults['web:windows'], undefined)

function render(el) {
  pendingCleanups = []
  assert.equal(el(), null)
  return pendingCleanups
}
function unmount(cleanups) {
  for (const cleanup of cleanups) cleanup()
}

assert.equal(command.resolve({ modal: null }).status, 'pass')

let selected = '第一行\n第二行 **加粗**'
let inserted
let cleared = 0
let dismissed = 0
let accepts = true
const inputActions = {
  insertQuote(text) {
    if (!accepts) return false
    inserted = text
    return true
  },
}
const props = {
  readText: () => selected,
  clearSelection: () => { cleared += 1 },
  dismiss: () => { dismissed += 1 },
  inputActions,
  sessionId: 'smoke-session',
}

let cleanups = render(() => slot.component(props))
assert.equal(command.resolve({ modal: 'shortcut-reference' }).status, 'pass')
const resolution = command.resolve({ modal: null })
assert.equal(resolution.status, 'handled')
resolution.run()
assert.equal(inserted, selected)
assert.equal(cleared, 1)
assert.equal(dismissed, 1)

accepts = false
inserted = undefined
const refused = command.resolve({ modal: null })
assert.equal(refused.status, 'handled')
refused.run()
assert.equal(inserted, undefined)
assert.equal(cleared, 1)
assert.equal(dismissed, 1)
unmount(cleanups)
assert.equal(command.resolve({ modal: null }).status, 'pass')

selected = null
accepts = true
cleanups = render(() => slot.component(props))
assert.equal(command.resolve({ modal: null }).status, 'pass')
unmount(cleanups)

console.log('PASS: Alt+R registration, bridge lifecycle, quote insertion, modal guard, and cleanup')
