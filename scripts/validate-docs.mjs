import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const required = [
  'docs/index.md',
  'docs/guide/installation.md',
  'docs/guide/quick-start.md',
  'docs/commands/index.md',
  'docs/en/index.md',
  'docs/public/CNAME',
  'docs/.vitepress/config.ts',
]

const missing = required.filter((file) => !existsSync(file))
if (missing.length) {
  console.error('Missing required documentation files:')
  for (const file of missing) console.error(`- ${file}`)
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
  const content = readFileSync(file, 'utf8')
  if (!content.trim()) {
    console.error(`Empty Markdown file: ${file}`)
    process.exitCode = 1
  }
}

if (!process.exitCode) console.log(`Validated ${markdownFiles.length} Markdown pages and custom-domain configuration.`)
