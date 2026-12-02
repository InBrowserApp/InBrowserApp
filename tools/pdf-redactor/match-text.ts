type Run = { str: string; hasEOL: boolean }
type Slice = { run: number; start: number; end: number }

const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" })

function normalize(value: string, matchCase: boolean) {
  const text = value
    .normalize("NFKC")
    .replace(/\u00ad/gu, "")
    .replace(/\s+/gu, " ")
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

function indexText(runs: readonly Run[], matchCase: boolean) {
  const text: string[] = []
  const offsets: Slice[] = []
  function append(value: string, offset: Slice) {
    for (let index = 0; index < value.length; index++) {
      const unit = value[index]!
      if (unit === " " && text.at(-1) === " ") continue
      text.push(unit)
      offsets.push(offset)
    }
  }
  for (const [run, { str, hasEOL }] of runs.entries()) {
    for (const { segment, index } of graphemes.segment(str)) {
      append(normalize(segment, matchCase), {
        run,
        start: index,
        end: index + segment.length,
      })
    }
    if (hasEOL) append(" ", { run, start: str.length, end: str.length })
  }
  return { text: text.join(""), offsets }
}

function intersections(text: string, queries: readonly string[]) {
  const found: { start: number; end: number }[] = []
  for (const query of queries) {
    let index = text.indexOf(query)
    while (index !== -1) {
      found.push({ start: index, end: index + query.length })
      index = text.indexOf(query, index + 1)
    }
  }
  found.sort((a, b) => a.start - b.start || b.end - a.end)
  const merged: typeof found = []
  for (const match of found) {
    const previous = merged.at(-1)
    if (previous && match.start < previous.end) {
      previous.end = Math.max(previous.end, match.end)
    } else {
      merged.push(match)
    }
  }
  return merged
}

export function matchRuns(
  runs: readonly Run[],
  queries: readonly string[],
  matchCase: boolean
) {
  const { text, offsets } = indexText(runs, matchCase)
  return intersections(text, queries).map(({ start, end }) => {
    const parts: Slice[] = []
    for (let index = start; index < end; index++) {
      const offset = offsets[index]!
      if (offset.start === offset.end) continue
      const previous = parts.at(-1)
      if (previous?.run === offset.run) previous.end = offset.end
      else parts.push({ ...offset })
    }
    const label = parts
      .map(({ run, start, end }, index) => {
        const prior = parts[index - 1]
        const lineBreak =
          prior && runs.slice(prior.run, run).some(({ hasEOL }) => hasEOL)
        return `${lineBreak ? " " : ""}${runs[run]!.str.slice(start, end)}`
      })
      .join("")
      .replace(/\s+/gu, " ")
      .trim()
    return { parts, text: label }
  })
}
