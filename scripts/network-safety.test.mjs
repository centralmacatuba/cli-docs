import assert from 'node:assert/strict'
import test from 'node:test'
import { isNonPublicAddress } from './network-safety.mjs'

test('rejects private and special-use IPv4 addresses', () => {
  for (const address of ['10.0.0.1', '127.0.0.1', '169.254.1.1', '172.16.0.1', '192.0.0.1', '192.0.2.1', '192.168.1.1', '198.51.100.2', '203.0.113.2', '224.0.0.1']) {
    assert.equal(isNonPublicAddress(address), true, address)
  }
})

test('accepts globally routable IPv4 addresses', () => {
  for (const address of ['1.1.1.1', '8.8.8.8', '93.184.216.34', '192.0.1.1', '192.0.3.1']) {
    assert.equal(isNonPublicAddress(address), false, address)
  }
})

test('rejects non-global IPv6, including NAT64 and IPv4-mapped addresses', () => {
  for (const address of ['::', '::1', 'fc00::1', 'fe80::1', 'ff02::1', '::ffff:127.0.0.1', '64:ff9b::a00:1', '2001:20::1', '2001:db8::1', '2001:db8:1::1', '2002:0808:0808::1', '3ffe::1', '3fff::1']) {
    assert.equal(isNonPublicAddress(address), true, address)
  }
})

test('accepts global IPv6 unicast addresses', () => {
  for (const address of ['2001:4860:4860::8888', '2606:4700:4700::1111']) {
    assert.equal(isNonPublicAddress(address), false, address)
  }
})
