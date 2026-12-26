import {
  decodeFile,
  parseInputTime,
  readTimedSubtitle,
  retimeSubtitle,
  SubtitleError,
} from "@workspace/subtitles"

export function readFile(bytes: ArrayBuffer) {
  const doc = readTimedSubtitle(decodeFile(bytes))
  for (const block of doc.blocks) {
    const cue = block.cue
    if (
      cue &&
      (!Number.isSafeInteger(cue.start) || !Number.isSafeInteger(cue.end))
    )
      throw new SubtitleError("timing")
    // Without a blank line a second cue would survive as unshifted dialogue.
    if (
      block.lines.some(
        (line, i) =>
          (!cue || i !== block.timingLine) &&
          /^\s*(?:\d+:)?\d+:\d{2}(?:[.,]\d+)?\s*-->/.test(line)
      )
    )
      throw new SubtitleError("invalid")
  }
  return doc
}
export const defaults = { start: "00:00:00.000", end: "" }
export function trim(
  doc: ReturnType<typeof readFile>,
  range: typeof defaults,
  lang: string
) {
  const start = parseInputTime(range.start, lang)
  const end = range.end.trim() ? parseInputTime(range.end, lang) : Infinity
  if (start === undefined) return { field: "start", error: "badTime" } as const
  if (end === undefined) return { field: "end", error: "badTime" } as const
  if (end <= start) return { field: "end", error: "order" } as const
  let count = 0
  let clipped = false
  const blocks: typeof doc.blocks = []
  for (const block of doc.blocks) {
    if (!block.cue) {
      blocks.push(block)
      continue
    }
    const cue = block.cue
    if (cue.end <= start || cue.start >= end) continue
    if (cue.start < start || cue.end > end) clipped = true
    count++
    blocks.push(
      doc.format === "vtt"
        ? block
        : {
            ...block,
            lines: [String(count), ...block.lines.slice(block.timingLine)],
            timingLine: 1,
          }
    )
  }
  if (!count) return { error: "empty" } as const
  const { cues, output } = retimeSubtitle(
    { ...doc, blocks },
    (ms) => Math.min(ms, end) - start
  )
  return { cues, output, clipped }
}
