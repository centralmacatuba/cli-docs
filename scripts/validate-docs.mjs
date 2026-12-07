import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const required = [
  'docs/index.md', 'docs/guide/installation.md', 'docs/guide/quick-start.md',
  'docs/commands/index.md', 'docs/commands/manifest.json',
  'docs/commands/generated.md', 'docs/en/commands/generated.md',
  'docs/releases.md', 'docs/en/releases.md', 'docs/404.md',
  'scripts/generate-command-reference.mjs', 'scripts/check-links.mjs',
  'scripts/markdown-urls.mjs', 'scripts/markdown-urls.test.mjs',\n  'scripts/network-safety.mjs', 'scripts/network-safety.test.mjs',
  '.github/workflows/link-check.yml', 'docs/en/index.md',
  'docs/public/CNAME', 'docs/.vitepress/config.ts',
  'docs/integrations/host.md', 'docs/integrations/monitor.md',
  'docs/en/integrations/host.md', 'docs/en/integrations/monitor.md',
]
const missing = required.filter((file) => !existsSync(file))
if (missing.length) {
  console.error('Missing required documentation files:')
  for (const file of missing) console.error('- ' + file)
  process.exitCode = 1
}
const cname = readFileSync('docs/public/CNAME', 'utf8').trim()
if (cname !== 'cli.centralmacatuba.qzz.io') {
  console.error('Unexpected custom domain in docs/public/CNAME')
  process.exitCode = 1
}
const markdownFiles = []
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) walk(path)
    else if (entry.name.endsWith('.md')) markdownFiles.push(path)
  }
}
walk('docs')
for (const file of markdownFiles) {
  if (!readFileSync(file, 'utf8').trim()) {
    console.error('Empty Markdown file: ' + file)
    process.exitCode = 1
  }
}
const manifest = JSON.parse(readFileSync('docs/commands/manifest.json', 'utf8'))
const releasePt = readFileSync('docs/releases.md', 'utf8')
const releaseEn = readFileSync('docs/en/releases.md', 'utf8')
const validSource = manifest.source?.repository?.startsWith('https://github.com/') &&
  /^[0-9a-f]{40}$/.test(manifest.source?.commit ?? '') &&
  releasePt.includes(manifest.source.commit) && releaseEn.includes(manifest.source.commit)
const validGroups = Array.isArray(manifest.groups) && manifest.groups.every((group) =>
  typeof group.path === 'string' && group.path.trim() &&
  typeof group.name === 'string' && typeof group.description === 'string' &&
  typeof group.descriptionEn === 'string' && Array.isArray(group.commands) &&
  group.commands.every((command) => typeof command === 'string'))
if (manifest.product !== 'Central Macatuba - CLI' || !validSource || !validGroups || !manifest.source.noteEn) {
  console.error('CLI command manifest metadata, localized descriptions, or release snapshot references are invalid.')
  process.exitCode = 1
}
if (!process.exitCode) console.log('Validated ' + markdownFiles.length + ' Markdown pages, command manifest, release snapshot, and custom-domain configuration.')
