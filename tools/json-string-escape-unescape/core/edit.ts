export function display(text: string) {
  return text.replace(/\r\n?/g, "\n")
}

// Textarea offsets count CRLF as a single character.
function offset(raw: string, index: number) {
  for (const pair of raw.matchAll(/\r\n/g)) {
    if (pair.index >= index) break
    index++
  }
  return index
}

// Preserve two visible breaks when editing brings a lone CR next to LF.
function join(left: string, right: string) {
  return left.endsWith("\r") && right.startsWith("\n")
    ? left + "\n" + right
    : left + right
}

// The textarea reports LF even for pasted CRLF and CR. Locate the edit
// around the caret and retain the original line endings on either side.
export function editedText(
  previous: string,
  next: string,
  caret: number,
  paste: string
) {
  if (!previous.includes("\r") && !paste.includes("\r")) return next
  const old = display(previous)
  const insertion = display(paste)
  let start = 0
  let end = next.length
  let oldEnd = old.length
  while (end > caret && next[end - 1] === old[oldEnd - 1]) {
    end--
    oldEnd--
  }
  const limit = Math.min(oldEnd, caret - insertion.length)
  while (start < limit && next[start] === old[start]) start++
  const middle = next.slice(start, end)
  const before = previous.slice(0, offset(previous, start))
  const after = previous.slice(offset(previous, oldEnd))
  return join(join(before, middle === insertion ? paste : middle), after)
}
