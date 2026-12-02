import { SubtitleError, type Cue } from "./model"
import { assText, cleanMarkup, escapeXml, plainText } from "./text"
import { parseTime } from "./time"

export function parseBlocks(
  content: string,
  format: "srt" | "vtt" | "sbv" | "subviewer"
): Cue[] {
  const text =
    format === "subviewer"
      ? content
          .split(/\[SUBTITLE\]/i)
          .pop()!
          .replace(/\[END SUBTITLE\]/gi, "")
          .trim()
      : content
  const blocks = text.split(/\n\s*\n/)
  const cues: Cue[] = []
  for (const [blockIndex, block] of blocks.entries()) {
    const lines = block.split("\n")
    if (format === "vtt") {
      const firstLine = lines[0]!
      if (blockIndex === 0 && /^WEBVTT(?:[ \t]|$)/.test(firstLine)) continue
      if (/^NOTE(?:[ \t]|$)/.test(firstLine)) continue
      // STYLE and REGION can also be IDs on an ordinary timed cue.
      if (
        /^(?:STYLE|REGION)(?:[ \t]|$)/.test(firstLine) &&
        !lines[1]?.includes("-->")
      )
        continue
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
    const end = parseTime(times[1]!.trim().split(/\s+/)[0]!)
    const body = lines.slice(index + 1).join("\n")
    const caption =
      format === "vtt"
        ? body.replace(/<(?:\d{2,}:)?\d{2}:\d{2}\.\d{3}>/g, "")
        : body
    cues.push({
      start,
      end,
      text: cleanMarkup(
        format === "subviewer"
          ? escapeXml(caption.replace(/\[br\]/gi, "\n"))
          : format === "sbv"
            ? escapeXml(caption)
            : caption
      ),
    })
  }
  return cues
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
