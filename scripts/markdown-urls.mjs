function stripFencedCode(markdown) {
  const lines = markdown.split(/\r?\n/)
  const output = []
  let activeFence = null

  let previousWasBlank = true
  let previousWasIndentedCode = false
  for (const line of lines) {
    // Remove blockquote container markers for syntax detection, while keeping
    // ordinary quoted prose intact in the output.
    const content = line.replace(/^(?: {0,3}> ?)+/, '')

    if (activeFence) {
      const closing = content.match(/^ {0,3}(\x60+|~+)\s*$/)
      if (closing && closing[1][0] === activeFence.character && closing[1].length >= activeFence.length) {
        activeFence = null
      }
      output.push('')
      previousWasBlank = true
      previousWasIndentedCode = false
      continue
    }

    // Indented code blocks are not active links, including inside blockquotes.
    // Indented code cannot interrupt a paragraph or list item (CommonMark
    // 4.4), so an indented line directly after prose is a continuation and
    // its links stay active.
    if (
      /^(?: {4,}|\t)/.test(content) &&
      !/^ {4,}(?:[-+*]|\d+[.)])\s+/.test(content) &&
      (previousWasBlank || previousWasIndentedCode)
    ) {
      output.push('')
      previousWasBlank = false
      previousWasIndentedCode = true
      continue
    }

    const opening = content.match(/^ {0,3}(\x60{3,}|~{3,})(.*)$/)
    if (opening && (opening[1][0] === '~' || !opening[2].includes(String.fromCharCode(96)))) {
      activeFence = { character: opening[1][0], length: opening[1].length }
      output.push('')
      previousWasBlank = true
      previousWasIndentedCode = false
      continue
    }
    output.push(line)
    previousWasBlank = content.trim() === ''
    previousWasIndentedCode = false
  }

  return output.join('\n')
}

function stripInlineCode(markdown) {
  // Inline code spans cannot cross a blank line into another block; process
  // each block separately so an unmatched backtick in one paragraph does not
  // swallow links from the next.
  return markdown
    .split(/(\n[ \t]*\n(?:[ \t]*\n)*)/)
    .map((part, index) => (index % 2 === 1 ? part : stripInlineCodeInBlock(part)))
    .join('')
}

function stripInlineCodeInBlock(markdown) {
  const tick = String.fromCharCode(96)
  const runs = []
  for (let index = 0; index < markdown.length;) {
    if (markdown[index] !== tick) {
      index++
      continue
    }
    const start = index
    while (markdown[index] === tick) index++
    runs.push({ start, end: index, length: index - start })
  }

  const nextSameLength = new Array(runs.length).fill(-1)
  const nextByLength = new Map()
  for (let index = runs.length - 1; index >= 0; index--) {
    const length = runs[index].length
    nextSameLength[index] = nextByLength.get(length) ?? -1
    nextByLength.set(length, index)
  }

  let result = ''
  let cursor = 0
  for (let index = 0; index < runs.length;) {
    const closing = nextSameLength[index]
    if (closing < 0) {
      index++
      continue
    }
    result += markdown.slice(cursor, runs[index].start)
    cursor = runs[closing].end
    index = closing + 1
  }
  return result + markdown.slice(cursor)
}

function trimUrlPunctuation(value) {
  let url = value
  while (/[.,;!?:]$/.test(url)) url = url.slice(0, -1)
  const pairs = [['(', ')'], ['[', ']'], ['{', '}']]
  for (const [open, close] of pairs) {
    while (url.endsWith(close)) {
      const opens = [...url].filter((char) => char === open).length
      const closes = [...url].filter((char) => char === close).length
      if (closes <= opens) break
      url = url.slice(0, -1)
    }
  }
  return url
}

export function extractAngleAutolinks(source) {
  return [...source.matchAll(/<(https?:\/\/[^>\s]+)>/g)].map((match) => match[1])
}

export function extractMarkdownLinkDestinations(source) {
  const destinations = []
  const linkStart = /!?\[[^\]]*\]\(\s*/g
  let match

  while ((match = linkStart.exec(source)) !== null) {
    let index = linkStart.lastIndex
    let destination = ''

    if (source[index] === '<') {
      const close = source.indexOf('>', index + 1)
      if (close < 0) continue
      destination = source.slice(index + 1, close)
      if (!destination.startsWith('http://') && !destination.startsWith('https://')) continue
      destinations.push(destination)
      continue
    }

    const candidate = source.slice(index, index + 8).toLowerCase()
    if (!candidate.startsWith('http://') && !candidate.startsWith('https://')) continue

    let depth = 0
    while (index < source.length) {
      const char = source[index]
      if (/\s/.test(char)) break
      if (char === '(') {
        depth++
        destination += char
      } else if (char === ')') {
        if (depth === 0) break
        depth--
        destination += char
      } else if (char === '\\' && index + 1 < source.length) {
        destination += source[index + 1]
        index++
      } else {
        destination += char
      }
      index++
    }

    if (destination && depth === 0) destinations.push(destination)
  }

  return [...new Set(destinations)]
}

export function extractUrls(markdown) {
  const source = stripInlineCode(stripFencedCode(markdown))
  const urls = new Set([
    ...extractAngleAutolinks(source),
    ...extractMarkdownLinkDestinations(source)
  ])

  // Bare URLs may be followed by Markdown delimiters or sentence punctuation.
  // Mask angle autolinks and Markdown link destinations first: they were
  // already extracted verbatim above, and re-scanning them would normalize
  // (and potentially invent) a different destination, e.g. trimming a
  // trailing '!' that is part of an autolink.
  const bareSource = source
    .replace(/<https?:\/\/[^>\s]+>/g, (span) => ' '.repeat(span.length))
    .replace(/\]\(\s*<?https?:\/\/[^)\s>]+>?/g, (span) => ' '.repeat(span.length))
  for (const match of bareSource.matchAll(/https?:\/\/[^\s<>"']+/g)) {
    const url = trimUrlPunctuation(match[0])
    if (url) urls.add(url)
  }
  return [...urls]
}
