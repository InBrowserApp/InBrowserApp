import { parseDecimalText } from "@workspace/localized-number"

export function lineWidth(raw: string, lang: string) {
  if (raw.length > 32) return null
  const digits = raw
    .trim()
    .replace(/[０-９]/g, (d) => String(d.charCodeAt(0) - 0xff10))
  const parsed = parseDecimalText(
    digits,
    lang === "th" ? "th-u-nu-thai" : lang,
    { allowGrouping: false }
  )
  if (parsed.kind !== "valid" || !/^\d+$/.test(parsed.value)) return null
  const width = Number(parsed.value)
  return width >= 1 && width <= 10000 ? width : null
}

export function wrapText(
  input: string,
  limit: number,
  split: boolean,
  reflow: boolean
) {
  let text = input.replace(/\r\n?|\u2028/g, "\n").replaceAll("\u2029", "\n\n")
  if (reflow) {
    text = text
      .replace(/^[^\S\n]+$/gm, "")
      .replace(/([^\n])\n(?=[^\n])/g, "$1 ")
  }
  const lines: string[] = []
  let line = "",
    length = 0,
    longest = 0
  function flush() {
    lines.push(line)
    longest = Math.max(longest, length)
    line = ""
    length = 0
  }
  function append(word: string, size: number) {
    if (length && length + 1 + size > limit) flush()
    if (length) {
      line += " "
      length++
    }
    line += word
    length += size
  }
  let word = "",
    size = 0
  for (const { segment } of new Intl.Segmenter().segment(text)) {
    const gap = segment === " " || segment === "\t" || segment === "\n"
    if (size && (gap || (split && size === limit))) {
      append(word, size)
      word = ""
      size = 0
    }
    if (segment === "\n") flush()
    else if (!gap) {
      word += segment
      size++
    }
  }
  if (size) append(word, size)
  flush()
  return { text: lines.join("\n"), lines: lines.length, longest }
}
