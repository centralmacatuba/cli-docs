const tick = String.fromCharCode(96)
const fence = tick.repeat(3)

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

export function extractUrls(markdown) {
  const fenced = markdown.replace(new RegExp(fence + '[\\s\\S]*?' + fence, 'g'), '')
  const inlineCode = new RegExp('(^|[^' + tick + '])' + tick + '[^' + tick + '\\n]*' + tick + '(?!' + tick + ')', 'g')
  const source = fenced.replace(inlineCode, '$1')
  const urls = new Set()

  // Angle-bracket autolinks preserve every character inside the brackets.
  for (const match of source.matchAll(/<(https?:\/\/[^>\s]+)>/g)) urls.add(match[1])

  // Markdown destinations balance parentheses without consuming the outer link delimiter.
  const markdownLink = /!?\[[^\]]*\]\(\s*(?:<((?:https?):\/\/[^>\s]+)>|((?:https?):\/\/(?:[^()\s]|\([^()\s]*\))+))/g
  for (const match of source.matchAll(markdownLink)) {
    const destination = match[1] ?? match[2]
    if (destination) urls.add(destination)
  }

  // Bare URLs may be followed by Markdown delimiters or sentence punctuation.
  for (const match of source.matchAll(/https?:\/\/[^\s<>"']+/g)) {
    const url = trimUrlPunctuation(match[0])
    if (url) urls.add(url)
  }
  return [...urls]
}
