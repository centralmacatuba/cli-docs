import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const root = 'docs'
const files = []
function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) walk(path)
    else if (entry.name.endsWith('.md')) files.push(path)
  }
}
walk(root)

const urls = new Map()
for (const file of files) {
  const markdown = readFileSync(file, 'utf8').replace(/```[\s\S]*?```/g, '')
  const matches = markdown.match(/https?:\/\/[^\s<>"')\]]+/g) ?? []
  for (let url of matches) {
    url = url.replace(/[.,;!?]+$/, '')
    if (!urls.has(url)) urls.set(url, new Set())
    urls.get(url).add(file)
  }
}

const entries = [...urls.entries()]
let cursor = 0
let failures = 0
let warnings = 0
async function check(url, sourceFiles) {
  let lastError = ''
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(12000), headers: { 'user-agent': 'Central-Macatuba-CLI-Docs-Link-Checker/1.0' } })
      if (response.status === 405 || response.status === 501) {
        const fallback = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(12000), headers: { range: 'bytes=0-0', 'user-agent': 'Central-Macatuba-CLI-Docs-Link-Checker/1.0' } })
        if (fallback.status >= 400 && fallback.status !== 403 && fallback.status !== 429) throw new Error('HTTP ' + fallback.status)
        if (fallback.status === 403 || fallback.status === 429) { warnings++; console.warn('WARN ' + url + ' — HTTP ' + fallback.status + ' (bot/rate-limit restriction)'); return }
        console.log('OK   ' + url + ' — HTTP ' + fallback.status)
        return
      }
      if (response.status === 403 || response.status === 429) { warnings++; console.warn('WARN ' + url + ' — HTTP ' + response.status + ' (bot/rate-limit restriction)'); return }
      if (response.status >= 400) throw new Error('HTTP ' + response.status)
      console.log('OK   ' + url + ' — HTTP ' + response.status)
      return
    } catch (error) { lastError = error instanceof Error ? error.message : String(error) }
  }
  failures++
  console.error('FAIL ' + url + ' — ' + lastError + ' — referenced in ' + [...sourceFiles].join(', '))
}
async function worker() {
  while (cursor < entries.length) {
    const [url, sourceFiles] = entries[cursor++]
    await check(url, sourceFiles)
  }
}
await Promise.all(Array.from({ length: Math.min(5, entries.length) }, () => worker()))
console.log('Checked ' + entries.length + ' unique external URLs in ' + files.length + ' Markdown files; ' + failures + ' failures, ' + warnings + ' blocked/rate-limited warnings.')
if (failures) process.exitCode = 1
