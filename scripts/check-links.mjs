import { readFileSync, readdirSync } from 'node:fs'
import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'
import { request as httpRequest } from 'node:http'
import { request as httpsRequest } from 'node:https'
import { join } from 'node:path'
import { extractUrls } from './markdown-urls.mjs'
import { isNonPublicAddress } from './network-safety.mjs'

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
  for (const url of extractUrls(readFileSync(file, 'utf8'))) {
    if (!urls.has(url)) urls.set(url, new Set())
    urls.get(url).add(file)
  }
}

const PRIVATE_SUFFIXES = ['.localhost', '.local', '.internal', '.test', '.invalid', '.example', '.home.arpa']
const PERMANENT_ERROR_CODES = new Set([
  'ENOTFOUND', 'ENODATA', 'EAI_FAIL', 'ERR_INVALID_URL',
  'ERR_TLS_CERT_ALTNAME_INVALID', 'CERT_HAS_EXPIRED', 'CERT_NOT_YET_VALID',
  'CERT_REVOKED', 'DEPTH_ZERO_SELF_SIGNED_CERT', 'SELF_SIGNED_CERT_IN_CHAIN',
  'UNABLE_TO_GET_ISSUER_CERT', 'UNABLE_TO_GET_ISSUER_CERT_LOCALLY',
  'UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'ERR_TLS_CERT_SIGNATURE_ALGORITHM_UNSUPPORTED'
])
function isPermanentError(error) {
  const code = error?.code ?? ''
  return PERMANENT_ERROR_CODES.has(code) ||
    /^(?:CERT_|ERR_TLS_CERT_|UNABLE_TO_|DEPTH_ZERO_)/.test(code) ||
    code === 'SELF_SIGNED_CERT_IN_CHAIN'
}
function isRejectedTargetError(message) {
  return /private or reserved|embedded URL credentials|unsupported URL|unsupported URL port|too many redirects|redirect response missing Location|resolves to a private/.test(message)
}

function displayError(error, url) {
  const message = error instanceof Error ? error.message : String(error)
  return message.replaceAll(url, displayUrl(url))
}

function displayUrl(value) {
  try {
    const safe = new URL(value)
    safe.username = ''
    safe.password = ''
    if (safe.search) safe.search = '?[redacted]'
    if (safe.hash) safe.hash = '#[redacted]'
    return safe.toString()
  } catch {
    return '<invalid URL>'
  }
}

function withTimeout(promise, milliseconds, message) {
  let timer
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(Object.assign(new Error(message), { code: 'ETIMEDOUT' })), milliseconds)
    })
  ]).finally(() => clearTimeout(timer))
}

async function resolvePublicTarget(url) {
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('unsupported URL protocol')
  const allowedPort = url.protocol === 'https:' ? 443 : 80
  if (url.port && Number(url.port) !== allowedPort) throw new Error('unsupported URL port')
  if (url.username || url.password) throw new Error('embedded URL credentials are not allowed')
  const hostname = url.hostname.toLowerCase().replace(/^\[|\]$/g, '')
  if (!hostname || hostname.includes('%') || hostname === 'localhost' || PRIVATE_SUFFIXES.some((suffix) => hostname.endsWith(suffix))) {
    throw new Error('private or reserved hostname is not allowed')
  }
  if (isIP(hostname)) {
    if (isNonPublicAddress(hostname)) throw new Error('private or reserved IP address is not allowed')
    return { address: hostname, family: isIP(hostname) }
  }
  const records = await withTimeout(lookup(hostname, { all: true, verbatim: true }), 8000, 'DNS lookup timeout')
  if (!records.length) throw Object.assign(new Error('hostname has no DNS records'), { code: 'ENODATA' })
  if (records.some((record) => isNonPublicAddress(record.address))) {
    throw new Error('hostname resolves to a private or reserved address')
  }
  return records[0]
}

function requestPinned(url, record, method = 'HEAD') {
  const hostname = url.hostname.toLowerCase().replace(/^\[|\]$/g, '')
  const transport = url.protocol === 'https:' ? httpsRequest : httpRequest
  const options = {
    protocol: url.protocol,
    hostname,
    port: url.port || undefined,
    path: url.pathname + url.search,
    method,
    headers: { 'user-agent': 'Central-Macatuba-CLI-Docs-Link-Checker/1.0' },
    lookup: (_host, lookupOptions, callback) => {
      if (lookupOptions?.all) callback(null, [record])
      else callback(null, record.address, record.family)
    },
    ...(url.protocol === 'https:' && !isIP(hostname) ? { servername: hostname } : {})
  }
  return new Promise((resolve, reject) => {
    const request = transport(options, resolve)
    const deadline = setTimeout(() => request.destroy(Object.assign(new Error('request timeout'), { code: 'ETIMEDOUT' })), 12000)
    request.once('response', () => clearTimeout(deadline))
    request.once('error', (error) => { clearTimeout(deadline); reject(error) })
    request.end()
  })
}

const transientStatuses = new Set([408, 425, 429, 500, 502, 503, 504])
async function request(url) {
  let current = new URL(url)
  for (let redirects = 0; redirects <= 5; redirects++) {
    const record = await resolvePublicTarget(current)
    let response = await requestPinned(current, record, 'HEAD')
    if ([404, 405, 501].includes(response.statusCode)) {
      response.destroy()
      response = await requestPinned(current, record, 'GET')
    }
    if ([301, 302, 303, 307, 308].includes(response.statusCode)) {
      const location = response.headers.location
      response.destroy()
      if (!location) throw new Error('redirect response missing Location header')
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
  let lastErrorCode = ''
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await request(url)
      const status = response.statusCode ?? 0
      response.destroy()
      if (status === 403 || status === 405 || status === 501) {
        warnings++
        console.warn('WARN ' + displayUrl(url) + ' — HTTP ' + status + ' (HEAD unavailable or access restricted)')
        return
      }
      if (transientStatuses.has(status)) {
        lastError = 'HTTP ' + status
        if (attempt < 2) {
          await new Promise((resolve) => setTimeout(resolve, 500 * (2 ** attempt)))
          continue
        }
        warnings++
        console.warn('WARN ' + displayUrl(url) + ' — ' + lastError + ' after 3 attempts (transient server response)')
        return
      }
      if (status >= 400) throw Object.assign(new Error('HTTP ' + status), { code: 'HTTP_' + status })
      console.log('OK   ' + displayUrl(url) + ' — HTTP ' + status)
      return
    } catch (error) {
      lastError = displayError(error, url)
      lastErrorCode = error?.code ?? ''
      if (isPermanentError(error) || isRejectedTargetError(lastError)) break
      if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 500 * (2 ** attempt)))
    }
  }
  if (isPermanentError({ code: lastErrorCode }) || lastErrorCode === 'ECONNREFUSED' || isRejectedTargetError(lastError) || /^HTTP_4\d\d$/.test(lastErrorCode)) {
    failures++
    console.error('FAIL ' + displayUrl(url) + ' — ' + lastError + ' — referenced in ' + [...sourceFiles].join(', '))
  } else {
    warnings++
    console.warn('WARN ' + displayUrl(url) + ' — ' + lastError + ' after 3 attempts (transient network/server error)')
  }
}
async function worker() {
  while (cursor < entries.length) {
    const [url, sourceFiles] = entries[cursor++]
    try {
      await check(url, sourceFiles)
    } catch (error) {
      failures++
      console.error('FAIL ' + displayUrl(url) + ' — unexpected checker error: ' + displayError(error, url) + ' — referenced in ' + [...sourceFiles].join(', '))
    }
  }
}
const workerResults = await Promise.allSettled(Array.from({ length: Math.min(5, entries.length) }, () => worker()))
for (const result of workerResults) {
  if (result.status === 'rejected') {
    failures++
    const message = result.reason instanceof Error ? result.reason.message : String(result.reason)
    console.error('FAIL link-check worker — ' + message)
  }
}
console.log('Checked ' + entries.length + ' unique external URLs in ' + files.length + ' Markdown files; ' + failures + ' failures, ' + warnings + ' warnings.')
if (failures) process.exitCode = 1
