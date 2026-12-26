import { readBlocks, replaceVttTimestamps } from "./blocks"
import { normalizeSubtitleLines, validateCueTiming } from "./files"
import { SubtitleError } from "./model"
import { clock, parseTime } from "./time"
import type { Cue } from "./model"

export function readTimedSubtitle(input: string) {
  const text = normalizeSubtitleLines(input).trimStart().replace(/\n+$/, "")
  if (!text) throw new SubtitleError("empty")
  const format = /^WEBVTT(?:\s|$)/.test(text) ? "vtt" : "srt"
  const blocks = readBlocks(text, format, { preserveVttPayload: true })
  if (
    format === "vtt" &&
    blocks[0]!.lines.some((line) => /^X-TIMESTAMP-MAP\s*=/i.test(line))
  )
    throw new SubtitleError("unsupported")
  const cues = blocks.flatMap(({ cue }) => (cue ? [cue] : []))
  validateCueTiming(cues)
  return { format, blocks, cues }
}

type AdjustedCue = { source: Cue; start: number; end: number }

export function retimeSubtitle(
  document: ReturnType<typeof readTimedSubtitle>,
  project: (milliseconds: number) => number
) {
  const cues: AdjustedCue[] = []
  const output: string[] = []
  const vtt = document.format === "vtt"
  let clipped = false
  for (const block of document.blocks) {
    const cue = block.cue
    if (!cue) {
      output.push(block.lines.join("\n"))
      continue
    }
    const projectedStart = project(cue.start)
    const projectedEnd = project(cue.end)
    if (projectedStart < 0) clipped = true
    if (projectedEnd <= 0) continue
    const start = Math.max(0, Math.round(projectedStart))
    const end = Math.max(start + 1, Math.round(projectedEnd))
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end))
      throw new RangeError("Corrected subtitle time is out of range")

    const lines = block.lines.slice(0, block.timingLine)
    const separator = vtt ? "." : ","
    lines.push(
      `${clock(start, separator)} --> ${clock(end, separator)}${block.settings}`
    )
    const body = block.lines.slice(block.timingLine + 1)
    if (body.length) {
      lines.push(
        vtt
          ? retimeInlineTimestamps(body, start, end, project)
          : body.join("\n")
      )
    }
    output.push(lines.join("\n"))
    cues.push({ source: cue, start, end })
  }
  return { cues, output: `${output.join("\n\n")}\n`, clipped }
}

function retimeInlineTimestamps(
  lines: string[],
  start: number,
  end: number,
  project: (milliseconds: number) => number
) {
  let previous = start
  return replaceVttTimestamps(lines, (tag) => {
    let time: number
    try {
      time = Math.round(project(parseTime(tag.slice(1, -1))))
    } catch {
      return ""
    }
    if (time <= previous || time >= end) return ""
    previous = time
    return `<${clock(time)}>`
  })
}
