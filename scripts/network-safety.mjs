import { isIP } from 'node:net'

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
  if (parts.length !== 8 || parts.some((part) => !/^[0-9a-f]{1,4}$/i.test(part))) return null
  const words = parts.map((part) => Number.parseInt(part || '0', 16))
  return words.every((word) => Number.isInteger(word) && word >= 0 && word <= 0xffff) ? words : null
}

function isNonPublicIPv4(address) {
  const parts = address.split('.').map(Number)
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return true
  const [a, b, c] = parts
  return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && ((b === 0 && (c === 0 || c === 2)) || b === 168 || (b === 88 && c === 99))) ||
    (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) ||
    (a === 203 && b === 0 && c === 113) || a >= 224
}

function isNonPublicIPv6(address) {
  const words = parseIPv6Words(address)
  if (!words) return true

  // Only accept the IANA global-unicast allocation (2000::/3).
  // This excludes loopback, ULA, link-local, multicast, mapped/compatible
  // IPv4, well-known NAT64, and other non-global address spaces by default.
  if (words[0] < 0x2000 || words[0] > 0x3fff) return true

  // IETF protocol assignments (2001::/23), 6to4 (2002::/16), and
  // documentation space (3fff::/20) are not valid public link targets.
  if ((words[0] === 0x2001 && (words[1] <= 0x01ff || words[1] === 0x0db8)) ||
      (words[0] === 0x3ffe) || // Deprecated 6bone allocation.
      words[0] === 0x2002 ||
      (words[0] === 0x3fff && (words[1] & 0xf000) === 0)) return true

  return false
}

export function isNonPublicAddress(address) {
  const family = isIP(address.split('%')[0])
  if (family === 4) return isNonPublicIPv4(address)
  if (family === 6) return isNonPublicIPv6(address)
  return true
}
