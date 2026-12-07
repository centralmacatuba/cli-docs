function stripFencedCode(markdown) {
  const lines = markdown.split(/\r?\n/)
  const output = []
  let activeFence = null

  for (const line of lines) {
    if (activeFence) {
      const closing = line.match(/^ {0,3}(`+|~+)\s*$/)
      if (closing && closing[1][0] === activeFence.character && closing[1].length >= activeFence.length) {
        activeFence = null
      }
      output.push('')
      continue
    }

    const opening = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/)
    if (opening && (opening[1][0] === '~' || !opening[2].includes('`'))) {
      activeFence = { character: opening[1][0], length: opening[1].length }
      output.push('')
      continue
    }
    output.push(line)
  }

  return output.join('\n')
}

function stripInlineCode(markdown) {
  const tick = String.fromCharCode(96)
  const pattern = new RegExp('(^|[^' + tick + '])(' + tick + '+)(?!' + tick + ')[\\s\\S]*?\\2(?!' + tick + ')', 'g')
  return markdown.replace(pattern, '$1')
}

function trimUrlPunctuation(value) {
  let url = value
  while (/[.,;!?]$/.test(url)) url = url.slice(0, -1)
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
  const markdownLink = /!?\[[^\]]*\]\(\s*(?:<((?:https?):\/\/[^>\s]+)>|((?:https?):\/\/(?:[^()\s]|\([^()\s]*\))+))/g
  return [...source.matchAll(markdownLink)]
    .map((match) => match[1] ?? match[2])
    .filter(Boolean)
}

export function extractUrls(markdown) {
  const source = stripInlineCode(stripFencedCode(markdown))
  const urls = new Set([
    ...extractAngleAutolinks(source),
    ...extractMarkdownLinkDestinations(source)
  ])

  // Bare URLs may be followed by Markdown delimiters or sentence punctuation.
  for (const match of source.matchAll(/https?:\/\/[^\s<>"']+/g)) {
    const url = trimUrlPunctuation(match[0])
    if (url) urls.add(url)
  }
  return [...urls]
}
