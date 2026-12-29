import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))

assert.equal(pkg.name, 'dsh-quote-shortcut')
assert.equal(pkg.private, undefined)
assert.equal(pkg.license, 'MIT')
assert.equal(pkg.engines.dsh, '^0.3.0-rc.5 || ^0.4.0-rc.1')
assert.equal(pkg.repository.url, 'git+https://github.com/SLZ2025/dsh-quote-shortcut.git')
assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
assert.equal(pkg.exports['./client'], './client.js')
assert.equal(pkg.exports['./package.json'], './package.json')
assert.ok(pkg.files.includes('docs'))

const patch = fs.readFileSync(path.join(root, pkg.dsh.bundle.patch), 'utf8')
assert.match(patch, new RegExp(`name:\\s*${pkg.name}\\b`))

for (const target of ['./index.js', './client.js', './icon.svg']) {
  assert.ok(fs.existsSync(path.join(root, target)), `missing ${target}`)
  assert.ok(pkg.files.includes(target.slice(2)), `${target} is not packed`)
}
assert.ok(pkg.files.includes('LICENSE'))
const languages = ['zh', 'en', 'ja', 'es', 'fr', 'de', 'ru', 'pt']
for (const language of languages) {
  const localeFile = path.join(root, 'locale', `${language}.json`)
  assert.ok(fs.existsSync(localeFile), `missing locale/${language}.json`)
  const locale = JSON.parse(fs.readFileSync(localeFile, 'utf8'))
  const guide = language === 'en' ? 'docs/GUIDE.md' : `docs/GUIDE.${language}.md`
  assert.equal(locale.meta?.detail, guide, `${language} must show its localized guide`)
  assert.ok(fs.existsSync(path.join(root, guide)), `missing ${guide}`)
}
assert.ok(fs.existsSync(path.join(root, 'docs', 'DETAIL.md')))
assert.ok(fs.statSync(path.join(root, 'icon.svg')).size <= 256 * 1024)
assert.ok(fs.existsSync(path.join(root, 'README.md')))
assert.ok(fs.existsSync(path.join(root, 'README.zh.md')))
assert.ok(fs.existsSync(path.join(root, 'LICENSE')))

console.log(`PASS: package metadata, exports, packed files, icon size, and ${languages.length} localized guides`)
