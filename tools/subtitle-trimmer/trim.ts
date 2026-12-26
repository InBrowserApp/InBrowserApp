import {
  type Cue,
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
          /^\s*(?:\d+:)?\d+:\d{2}(?:[.,]\d+)?\s*-->\s*(?:\d+:)?\d+:\d{2}\b/.test(
            line
          )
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
  const overlaps = (cue: Cue) => cue.end > start && cue.start < end
  const project = (ms: number) => Math.max(0, Math.min(ms, end) - start)
  const cues = doc.cues.filter(overlaps)
  const count = cues.length
  if (!count) return { error: "empty" } as const
  const clipped = cues.some((cue) => cue.start < start || cue.end > end)
  const visible = count > 4 ? [...cues.slice(0, 2), ...cues.slice(-2)] : cues
  const preview = visible.map((source) => ({
    source,
    start: project(source.start),
    end: project(source.end),
  }))

  // Only rebuild the file on download. Keep VTT metadata and cue IDs unchanged.
  function output() {
    const blocks: typeof doc.blocks = []
    for (const block of doc.blocks) {
      if (block.cue && !overlaps(block.cue)) continue
      if (doc.format === "srt" && block.cue) {
        blocks.push({
          ...block,
          lines: [
            String(blocks.length + 1),
            ...block.lines.slice(block.timingLine),
          ],
          timingLine: 1,
        })
      } else blocks.push(block)
    }
    return retimeSubtitle({ ...doc, blocks }, project).output
  }
  return { count, preview, clipped, output }
}
