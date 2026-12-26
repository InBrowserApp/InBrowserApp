import { SubtitleError, type Cue } from "./model"
import { assText, cleanMarkup, escapeXml, plainText } from "./text"
import { parseTime } from "./time"

type SubtitleBlock = { lines: string[] } & (
  | { cue?: undefined }
  | { cue: Cue; timingLine: number; settings: string }
)

const inlineVttTimestamp = /<(?:\d{2,}:)?\d{2}:\d{2}\.\d{3}>/g

export function replaceVttTimestamps(
  lines: string[],
  replace: (tag: string) => string
) {
  // Removing a standalone timestamp must not leave a blank cue separator.
  return lines
    .map((line) => line.replace(inlineVttTimestamp, replace))
    .filter(Boolean)
    .join("\n")
}

export function readBlocks(
  content: string,
  format: "srt" | "vtt" | "sbv" | "subviewer",
  { preserveVttPayload = false } = {}
): SubtitleBlock[] {
  const text =
    format === "subviewer"
      ? content
          .split(/\[SUBTITLE\]/i)
          .pop()!
          .replace(/\[END SUBTITLE\]/gi, "")
          .trim()
      : content
  const blocks = text.split(
    format === "vtt" && preserveVttPayload ? /\n{2,}/ : /\n\s*\n/
  )
  return blocks.map((block, blockIndex) => {
    const lines = block.split("\n")
    if (format === "vtt") {
      const firstLine = lines[0]!
      if (
        (blockIndex === 0 && /^WEBVTT(?:[ \t]|$)/.test(firstLine)) ||
        /^NOTE(?:[ \t]|$)/.test(firstLine)
      )
        return { lines }
      // STYLE and REGION can also be IDs on an ordinary timed cue.
      if (
        /^(?:STYLE|REGION)(?:[ \t]|$)/.test(firstLine) &&
        !lines[1]?.includes("-->")
      )
        return { lines }
    }
    const index = lines.findIndex((line) =>
      format === "srt" || format === "vtt"
        ? line.includes("-->")
        : /^\d[^\n]*,\d/.test(line)
    )
    if (index < 0) throw new SubtitleError("invalid")
    const times = lines[index]!.split(
      format === "srt" || format === "vtt" ? "-->" : ","
    ).map((time) => time.trim())
    if (times.length !== 2 || index > 1) throw new SubtitleError("invalid")
    const start = parseTime(times[0]!)
    const endTime = times[1]!.split(/\s+/)[0]!
    const end = parseTime(endTime)
    const settings = times[1]!.slice(endTime.length)
    const body = lines.slice(index + 1)
    const caption =
      format === "vtt" ? replaceVttTimestamps(body, () => "") : body.join("\n")
    const text = cleanMarkup(
      format === "subviewer"
        ? escapeXml(caption.replace(/\[br\]/gi, "\n"))
        : format === "sbv"
          ? escapeXml(caption)
          : caption
    )
    return { lines, cue: { start, end, text }, timingLine: index, settings }
  })
}

export function parseBlocks(
  content: string,
  format: Parameters<typeof readBlocks>[1]
): Cue[] {
  return readBlocks(content, format).flatMap(({ cue }) => (cue ? [cue] : []))
}

export function parseAss(content: string): Cue[] {
  let fields: string[] = []
  let events = false
  const cues: Cue[] = []
  for (const line of content.split("\n")) {
    if (line.startsWith("[")) events = /^\[Events\]/i.test(line)
    if (!events) continue
    if (/^Format:/i.test(line))
      fields = line
        .slice(7)
        .split(",")
        .map((part) => part.trim().toLowerCase())
    if (!/^Dialogue:/i.test(line)) continue
    const data = line.slice(9).trimStart().split(",")
    const textIndex = fields.indexOf("text")
    const startIndex = fields.indexOf("start")
    const endIndex = fields.indexOf("end")
    if (
      textIndex !== fields.length - 1 ||
      startIndex < 0 ||
      endIndex < 0 ||
      data.length < fields.length
    )
      throw new SubtitleError("invalid")
    const text = assText(data.slice(textIndex).join(","))
    if (!plainText(text).trim()) continue
    cues.push({
      start: parseTime(data[startIndex]!),
      end: parseTime(data[endIndex]!),
      text,
    })
  }
  return cues
}
