import assert from 'node:assert/strict'
import test from 'node:test'
import { extractAngleAutolinks, extractMarkdownLinkDestinations, extractUrls } from './markdown-urls.mjs'

test('preserves parentheses in angle-bracket autolinks', () => {
  assert.deepEqual(extractAngleAutolinks('<https://example.org/a(b)c>'), ['https://example.org/a(b)c'])
})

test('preserves balanced parentheses in Markdown link destinations', () => {
  assert.deepEqual(extractMarkdownLinkDestinations('[page](https://example.org/a(b)c)'), ['https://example.org/a(b)c'])
})

test('removes only the unmatched closing parenthesis from Markdown syntax', () => {
  assert.deepEqual(extractMarkdownLinkDestinations('[page](https://example.org/path)'), ['https://example.org/path'])
})

test('preserves balanced parentheses in bare URLs and strips sentence punctuation', () => {
  assert.deepEqual(extractUrls('See https://example.org/a(b)c.'), ['https://example.org/a(b)c'])
})

test('ignores fenced and inline code examples', () => {
  const markdown = 'Inline ' + String.fromCharCode(96) + 'https://ignored.example' + String.fromCharCode(96) +
    '\n\n' + String.fromCharCode(96).repeat(3) + 'sh\necho https://ignored.example\n' +
    String.fromCharCode(96).repeat(3) + '\n\n<https://example.org/real>'
  assert.deepEqual(extractUrls(markdown), ['https://example.org/real'])
})

test('deduplicates repeated destinations', () => {
  assert.deepEqual(extractUrls('[a](https://example.org/x) <https://example.org/x>'), ['https://example.org/x'])
})


test('ignores tilde-fenced code blocks', () => {
  const markdown = '~~~~text\nhttps://ignored.example\n~~~~\n\n<https://example.org/real>'
  assert.deepEqual(extractUrls(markdown), ['https://example.org/real'])
})

test('ignores inline code spans with variable-length backtick delimiters', () => {
  const ticks = String.fromCharCode(96).repeat(2)
  const markdown = 'Example ' + ticks + 'https://ignored.example' + ticks + ' <https://example.org/real>'
  assert.deepEqual(extractUrls(markdown), ['https://example.org/real'])
})

test('ignores backtick fences longer than three characters', () => {
  const ticks = String.fromCharCode(96).repeat(4)
  const markdown = ticks + 'text\nhttps://ignored.example\n' + ticks + '\n<https://example.org/real>'
  assert.deepEqual(extractUrls(markdown), ['https://example.org/real'])
})


test('preserves nested parentheses in Markdown link destinations', () => {
  assert.deepEqual(
    extractMarkdownLinkDestinations('[page](https://example.org/a(b(c)d)e)'),
    ['https://example.org/a(b(c)d)e']
  )
})

test('ignores fenced code inside blockquotes', () => {
  const ticks = String.fromCharCode(96).repeat(3)
  const markdown = '> ' + ticks + 'text\n> https://ignored.example\n> ' + ticks +
    '\n\n> Live link: <https://example.org/real>'
  assert.deepEqual(extractUrls(markdown), ['https://example.org/real'])
})

test('ignores indented code blocks', () => {
  const markdown = 'Example:\n\n    https://ignored.example\n\n<https://example.org/real>'
  assert.deepEqual(extractUrls(markdown), ['https://example.org/real'])
})

test('ignores indented code blocks inside blockquotes', () => {
  const markdown = '> Example:\n> \n>     https://ignored.example\n>\n> <https://example.org/real>'
  assert.deepEqual(extractUrls(markdown), ['https://example.org/real'])
})

test('keeps links in four-space nested list items', () => {
  const markdown = '- Parent item\n    - Nested item with [link](https://example.org/nested)'
  assert.deepEqual(extractUrls(markdown), ['https://example.org/nested'])
})

test('does not treat a colon after a Markdown link as part of its URL', () => {
  assert.deepEqual(extractUrls('[documentation](https://example.org/guide):'), ['https://example.org/guide'])
})

test('keeps links in indented paragraph and list continuations', () => {
  assert.deepEqual(
    extractUrls('Prose continues\n    with [link](https://example.org/continuation)'),
    ['https://example.org/continuation']
  )
  assert.deepEqual(
    extractUrls('- Item\n    continuation https://example.org/list-continuation'),
    ['https://example.org/list-continuation']
  )
})

test('inline code spans do not cross blank lines', () => {
  const tick = String.fromCharCode(96)
  const markdown = 'Use ' + tick + ' solto.\n\n\n\nDepois [link](https://example.org/real) ' + tick + 'fim' + tick + '.'
  assert.deepEqual(extractUrls(markdown), ['https://example.org/real'])
})

test('does not re-normalize angle autolink destinations', () => {
  assert.deepEqual(extractUrls('<https://example.org/release!>'), ['https://example.org/release!'])
})
