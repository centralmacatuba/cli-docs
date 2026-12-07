import { readFileSync, readdirSync } from 'node:fs'
import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'
import { join } from 'node:path'

const files = []
function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) walk(path)
    else if (entry.name.endsWith('.md')) files.push(path)
  }
}
walk('docs')
const urls = new Map()
for (const file of files) {
  const fence = String.fromCharCode(96).repeat(3)
  const markdown = readFileSync(file, 'utf8').replace(new RegExp(fence + '[\\s\\S]*?' + fence, 'g'), '')
  const matches = markdown.match(/https?:\/\/[^\s<>"')\]]+/g) ?? []
  for (let url of matches) {
    url = url.replace(/[.,;!?]+$/, '')
    if (!urls.has(url)) urls.set(url, new Set())
    urls.get(url).add(file)
  }
}
const PRIVATE_SUFFIXES = ['.localhost', '.local', '.internal', '.test', '.invalid', '.example', '.home.arpa']
function parseIPv6Words(address) {
  let value = address.toLowerCase().split('%')[0]
  const ipv4Tail = value.match(/(\d+\.\d+\.\d+\.\d+)$/)
  if (ipv4Tail) {
    const octets = ipv4Tail[1].split('.').map(Number)
    if (octets.length !== 4 || octets.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return null
    const high = ((octets[0] << 8) | octets[1]).toString(16)
    const low = ((octets[2] << 8) | octets[3]).toString(16)
    value = value.slice(0, -ipv4Tail[1].length) + high + ':' + low
  }
  const halves = value.split('::')
  if (halves.length > 2) return null
  const left = halves[0] ? halves[0].split(':') : []
  const right = halves.length === 2 && halves[1] ? halves[1].split(':') : []
  const missing = halves.length === 2 ? 8 - left.length - right.length : 0
  if ((halves.length === 2 && missing < 1) || (halves.length === 1 && left.length !== 8)) return null
  const parts = halves.length === 2 ? [...left, ...Array(missing).fill('0'), ...right] : left
  if (parts.length !== 8) return null
  const words = parts.map((part) => Number.parseInt(part || '0', 16))
  return words.every((word) => Number.isInteger(word) && word >= 0 && word <= 0xffff) ? words : null
}
function isPrivateAddress(address) {
  if (address.includes(':')) {
    const value = address.toLowerCase().split('%')[0]
    if (value === '::' || value === '::1' || value.startsWith('fc') || value.startsWith('fd') ||
        /^fe[89ab]/.test(value) || value.startsWith('ff') || value.startsWith('2001:db8:')) return true
    const words = parseIPv6Words(value)
    if (!words) return true
    // Reject IPv4-mapped/compatible IPv6 addresses when their embedded IPv4 is private.
    if (words.slice(0, 5).every((word) => word === 0) && (words[5] === 0xffff || words[5] === 0)) {
      const embedded = [words[6] >> 8, words[6] & 255, words[7] >> 8, words[7] & 255].join('.')
      if (isPrivateAddress(embedded)) return true
    }
    // 6to4 and Teredo can tunnel to IPv4 destinations; reject these transition ranges.
    if (words[0] === 0x2002 || (words[0] === 0x2001 && words[1] === 0)) return true
    return false
  }
  const parts = address.split('.').map(Number)
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return true
  const [a, b, c] = parts
  return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && (b === 168 || (b === 0 && (c === 0 || c === 2)) || (b === 88 && c === 99))) ||
    (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) ||
    (a === 203 && b === 0 && c === 113) || a >= 224
}
async function assertPublicTarget(url) {
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('unsupported URL protocol')
  if (url.username || url.password) throw new Error('embedded URL credentials are not allowed')
  const hostname = url.hostname.toLowerCase().replace(/^\[|\]$/g, '')
  if (!hostname || hostname === 'localhost' || PRIVATE_SUFFIXES.some((suffix) => hostname.endsWith(suffix))) throw new Error('private or reserved hostname is not allowed')
  if (isIP(hostname)) {
    if (isPrivateAddress(hostname)) throw new Error('private or reserved IP address is not allowed')
    return
  }
  const records = await lookup(hostname, { all: true, verbatim: true })
  if (!records.length || records.some((record) => isPrivateAddress(record.address))) throw new Error('hostname resolves to a private or reserved address')
}
const transientStatuses = new Set([408, 425, 429, 500, 502, 503, 504])
async function request(url, method) {
  let current = new URL(url)
  for (let redirects = 0; redirects <= 5; redirects++) {
    await assertPublicTarget(current)
    const response = await fetch(current, {
      method, redirect: 'manual', signal: AbortSignal.timeout(12000),
      headers: { 'user-agent': 'Central-Macatuba-CLI-Docs-Link-Checker/1.0', ...(method === 'GET' ? { range: 'bytes=0-0' } : {}) }
    })
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get('location')
      await response.body?.cancel()
      if (!location) return response
      if (redirects === 5) throw new Error('too many redirects')
      current = new URL(location, current)
      continue
    }
    return response
  }
  throw new Error('too many redirects')
}
const entries = [...urls.entries()]
let cursor = 0, failures = 0, warnings = 0
async function check(url, sourceFiles) {
  let lastError = ''
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      let response = await request(url, 'HEAD')
      if (response.status === 405 || response.status === 501) {
        await response.body?.cancel()
        response = await request(url, 'GET')
      }
      const status = response.status
      await response.body?.cancel()
      if (status === 403 || status === 429) {
        warnings++
        console.warn('WARN ' + url + ' — HTTP ' + status + ' (bot/rate-limit restriction)')
        return
      }
      if (transientStatuses.has(status)) {
        lastError = 'HTTP ' + status
        if (attempt < 2) {
          await new Promise((resolve) => setTimeout(resolve, 500 * (2 ** attempt)))
          continue
        }
        warnings++
        console.warn('WARN ' + url + ' — ' + lastError + ' after 3 attempts (transient server response)')
        return
      }
      if (status >= 400) throw new Error('HTTP ' + status)
      console.log('OK   ' + url + ' — HTTP ' + status)
      return
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error)
      if (/private or reserved|embedded URL credentials|unsupported URL|too many redirects|resolves to a private/.test(lastError)) break
      if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 500 * (2 ** attempt)))
    }
  }
  if (/private or reserved|embedded URL credentials|unsupported URL|too many redirects|resolves to a private/.test(lastError)) {
    failures++
    console.error('BLOCK ' + url + ' — ' + lastError + ' — referenced in ' + [...sourceFiles].join(', '))
  } else if (/HTTP 4\d\d/.test(lastError) && !/HTTP (403|408|425|429)/.test(lastError)) {
    failures++
    console.error('FAIL ' + url + ' — ' + lastError + ' — referenced in ' + [...sourceFiles].join(', '))
  } else {
    warnings++
    console.warn('WARN ' + url + ' — ' + lastError + ' after 3 attempts (transient network/server error)')
  }
}
async function worker() {
  while (cursor < entries.length) {
    const [url, sourceFiles] = entries[cursor++]
    await check(url, sourceFiles)
  }
}
await Promise.all(Array.from({ length: Math.min(5, entries.length) }, () => worker()))
console.log('Checked ' + entries.length + ' unique external URLs in ' + files.length + ' Markdown files; ' + failures + ' failures, ' + warnings + ' warnings.')
if (failures) process.exitCode = 1
