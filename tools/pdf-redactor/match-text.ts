export type TextSpan = { start: number; end: number; label?: string }

const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" })
const rtl = /[\p{Script=Arabic}\p{Script=Hebrew}]/u

export function stripDiscretionaryHyphens(value: string) {
  // PDFium represents an extracted line-end hyphen with U+0002 or U+FFFE.
  return value
    .replaceAll("\u0002", "")
    .replaceAll("\ufffe", "")
    .replaceAll("\u00ad", "")
}

function normalize(value: string, matchCase: boolean) {
  const text = stripDiscretionaryHyphens(value.normalize("NFKC")).replace(
    /\s+/gu,
    " "
  )
  return matchCase ? text : text.toUpperCase()
}

export function keywordQueries(input: string, matchCase: boolean) {
  return [
    ...new Set(
      input
        .split(/\r?\n/u)
        .map((line) => normalize(line, matchCase).trim())
        .filter(Boolean)
    ),
  ]
}

export function mergeSpans(spans: TextSpan[]) {
  const merged: TextSpan[] = []
  spans.sort((a, b) => a.start - b.start || b.end - a.end)
  for (const span of spans) {
    const prior = merged.at(-1)
    if (!prior || span.start >= prior.end) {
      merged.push({ ...span })
    } else if (span.end > prior.end) {
      prior.end = span.end
      delete prior.label
    } else if (
      span.start === prior.start &&
      span.end === prior.end &&
      span.label
    ) {
      prior.label = span.label
    }
  }
  return merged
}

function indexText(value: string, matchCase: boolean) {
  const text: string[] = []
  const offsets: TextSpan[] = []
  for (const { segment, index } of graphemes.segment(value)) {
    const piece = normalize(segment, matchCase)
    const offset = { start: index, end: index + segment.length }
    for (let i = 0; i < piece.length; i++) {
      const unit = piece[i]!
      if (unit === " " && text.at(-1) === " ") continue
      text.push(unit)
      offsets.push(offset)
    }
  }
  return { text: text.join(""), offsets }
}

function escape(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function rtlPattern(query: string) {
  const words = query.split(" ").map((word) => {
    if (!rtl.test(word)) return escape(word)
    const reversed = Array.from(
      graphemes.segment(word),
      ({ segment }) => segment
    )
      .reverse()
      .join("")
    return reversed === word
      ? escape(word)
      : `(?:${escape(word)}|${escape(reversed)})`
  })
  // Some producers store RTL words in visual order and preserve selected words
  // in logical order. Keep LTR numbers in their authored order inside a word.
  return new RegExp(
    `(?=(${words.join(" ")}|${words.reverse().join(" ")}))`,
    "gu"
  )
}

export function textSpans(
  value: string,
  queries: readonly string[],
  matchCase: boolean
) {
  const { text, offsets } = indexText(value, matchCase)
  const spans: TextSpan[] = []
  function append(index: number, length: number, label?: string) {
    spans.push({
      start: offsets[index]!.start,
      end: offsets[index + length - 1]!.end,
      label,
    })
  }
  for (const query of queries) {
    if (rtl.test(query)) {
      for (const match of text.matchAll(rtlPattern(query)))
        append(match.index, match[1]!.length, query)
      continue
    }
    let index = text.indexOf(query)
    while (index >= 0) {
      append(index, query.length)
      index = text.indexOf(query, index + 1)
    }
  }
  return mergeSpans(spans)
}
