import { cleanMarkup, parseTime, plainText } from "@workspace/subtitles"

type Cue = {
  number: number
  line: number
  start: number | undefined
  end: number | undefined
  text: string
  missingSeparator: boolean
}

type Block = { line: number; lines: string[] }

const timestamps = {
  vtt: /^(?:\d{2,}:)?[0-5]\d:[0-5]\d\.\d{3}$/,
  srt: /^\d{2,}:[0-5]\d:[0-5]\d[,.]\d{3}$/,
}
const looksTimed = /^\s*\d+:\d.*-->|-->\s*\d+:\d/

function readTimestamp(value: string, vtt: boolean): number | undefined {
  if (!timestamps[vtt ? "vtt" : "srt"].test(value)) return undefined
  const milliseconds = Math.round(parseTime(value))
  return Number.isSafeInteger(milliseconds) ? milliseconds : undefined
}

function timingIndex(lines: string[]) {
  return lines.length === 1 || lines[0]!.includes("-->") ? 0 : 1
}

function visibleText(line: string) {
  return plainText(
    cleanMarkup(
      line
        .replace(/<(?:\d{2,}:)?\d{2}:\d{2}\.\d{3}>/g, "")
        .replace(/\{\\[^{}]+\}/g, "")
    )
  ).replace(/\p{Bidi_Control}/gu, "")
}

function readCue(
  block: Block,
  number: number,
  vtt: boolean,
  missingSeparator: boolean
): Cue {
  const index = timingIndex(block.lines)
  const times = block.lines[index]!.split("-->")
  const [left, right] = times.length === 2 ? times : ["", ""]
  return {
    number,
    line: block.line + index,
    start: readTimestamp(left!.trim(), vtt),
    end: readTimestamp(right!.trim().split(/\s+/, 1)[0]!, vtt),
    text: block.lines
      .slice(index + 1)
      .map(visibleText)
      .join("\n"),
    missingSeparator,
  }
}

function appendCues(cues: Cue[], block: Block, vtt: boolean, header: boolean) {
  let start = 0
  function append(end: number) {
    if (header && start === 0) return
    const lines = block.lines.slice(start, end)
    cues.push(
      readCue(
        { line: block.line + start, lines },
        cues.length + 1,
        vtt,
        start > 0
      )
    )
  }

  for (
    let i = header ? 1 : timingIndex(block.lines) + 1;
    i < block.lines.length;
    i++
  ) {
    // A timecode distinguishes an undelimited cue from caption text with an arrow.
    if (!looksTimed.test(block.lines[i]!)) continue
    const srtId =
      !vtt && i - start > 2 && /^\s*\d+\s*$/.test(block.lines[i - 1]!)
    const end = srtId ? i - 1 : i
    append(end)
    start = end
  }
  append(block.lines.length)
}

export function readCues(input: string): Cue[] {
  const lines = input.replace(/^\uFEFF/, "").split(/\r\n?|\n/)
  const first = lines.findIndex((line) => line.trim())
  if (first < 0) return []
  const vtt = /^WEBVTT(?:[ \t]|$)/.test(lines[first]!)
  if (
    !vtt &&
    !lines.some((line) => line.includes("-->") || /^\s*\d+\s*$/.test(line))
  )
    return []

  const cues: Cue[] = []
  let block: Block = { line: first + 1, lines: [] }
  for (let i = first; i <= lines.length; i++) {
    const line = lines[i]
    if (line !== undefined && (vtt ? line !== "" : line.trim() !== "")) {
      block.lines.push(line)
      continue
    }
    if (block.lines.length) {
      const head = block.lines[0]!
      const header = vtt && block.line === first + 1
      const metadata =
        vtt &&
        !header &&
        (/^NOTE(?:[ \t]|$)/.test(head) ||
          (/^(?:STYLE|REGION)[ \t]*$/.test(head) &&
            !block.lines[1]?.includes("-->")))
      if (!metadata) appendCues(cues, block, vtt, header)
    }
    block = { line: i + 2, lines: [] }
  }
  return cues
}
