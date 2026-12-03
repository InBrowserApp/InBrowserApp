import { frameCountPerDay, timecodeToFrames } from "@workspace/timecode"
import type { FrameRate } from "@workspace/timecode"
import type { ClipList } from "../types"

type EventLine = { line: number; words: string[] }
type Event = {
  id: string
  title: string
  sourceDrop: boolean
  timelineDrop: boolean
  lines: EventLine[]
  from?: string
  to?: string
  sourceFile?: string
}

const timecode = /^\d{2}:\d{2}:\d{2}[:;]\d{2}$/
const dropHeader = /^\s*FCM:\s*DROP\s+FRAME\b/im

export function readEdl(source: string) {
  let title = ""
  let sourceDrop = false
  let timelineDrop: boolean | undefined
  let current: Event | undefined
  let needsDropRate = false
  const events: Event[] = []
  for (const [index, raw] of source.split(/\r\n?|\n/).entries()) {
    const line = raw.trim()
    const header = /^(TITLE|FCM):\s*(.*)$/i.exec(line)
    if (header) {
      if (header[1]!.toUpperCase() === "TITLE") {
        title = header[2]!
        sourceDrop = false
        timelineDrop = undefined
      } else {
        sourceDrop = dropHeader.test(line)
        // The first FCM declares the record mode. Later FCM lines describe
        // source reels whose timecodes use another counting mode.
        timelineDrop ??= sourceDrop
      }
      current = undefined
      continue
    }
    const words = line.split(/\s+/)
    const id = words[0]!
    if (/^\d+$/.test(id) && (id.length >= 3 || words.length >= 8)) {
      if (!current || current.id !== id) {
        current = {
          id,
          title,
          sourceDrop,
          timelineDrop: timelineDrop ?? false,
          lines: [],
        }
        events.push(current)
      }
      current.lines.push({ line: index + 1, words })
      needsDropRate ||=
        current.sourceDrop ||
        current.timelineDrop ||
        words
          .slice(-4)
          .some((value) => timecode.test(value) && value.includes(";"))
      continue
    }
    const name = /^(?:\*\s*)?(FROM|TO) CLIP NAME\s*:\s*(.+)$/i.exec(line)
    if (name && current) {
      if (name[1]!.toUpperCase() === "FROM") current.from = name[2]!
      else current.to = name[2]!
    }
    const file =
      /^(?:\*\s*)?(?:FROM (?:FILE|CLIP)|SOURCE FILE)\s*:\s*(.+)$/i.exec(line)
    if (file && current) current.sourceFile = file[1]!.split(/[\\/]/).at(-1)
  }
  return { events, needsDropRate }
}

function parseRange(
  start: string,
  end: string,
  rate: FrameRate,
  drop: boolean
): number | undefined {
  const actual = drop ? { ...rate, drop: rate.nominal / 15 } : rate
  const frame = (value: string) =>
    timecodeToFrames(drop ? value.replace(/:(\d{2})$/, ";$1") : value, actual)
  const first = frame(start)
  const last = frame(end)
  if (!("frames" in first) || !("frames" in last)) return
  const wrap = start.startsWith("23:") && end.startsWith("00:")
  const count =
    last.frames - first.frames + (wrap ? frameCountPerDay(actual) : 0)
  return count >= 0 ? count : undefined
}

export function edlClipList(
  document: ReturnType<typeof readEdl>,
  rate: FrameRate
): ClipList {
  const result: ClipList = { format: "edl", rows: [], skipped: [] }
  for (const event of document.events) {
    const hasTransition = event.lines.some(({ words }) =>
      /^[DW]/i.test(words[3] ?? "")
    )
    for (const { words, line } of event.lines) {
      const [, reel, track, edit] = words
      const times = words.slice(-4)
      if (words.length < 8 || !times.every((value) => timecode.test(value))) {
        result.skipped.push({ label: line, issue: "invalidTiming" })
        continue
      }
      if (
        !/^(?:C|D|W\d*|K[A-Z]*)$/i.test(edit!) ||
        /^(?:BL|BLACK)$/i.test(reel!)
      ) {
        result.skipped.push({ label: line, issue: "unsupported" })
        continue
      }
      const [sourceIn, sourceOut, timelineIn, timelineOut] = times as [
        string,
        string,
        string,
        string,
      ]
      const sourceDrop =
        event.sourceDrop || sourceIn.includes(";") || sourceOut.includes(";")
      const timelineDrop =
        event.timelineDrop ||
        timelineIn.includes(";") ||
        timelineOut.includes(";")
      const frames = parseRange(timelineIn, timelineOut, rate, timelineDrop)
      const source = parseRange(sourceIn, sourceOut, rate, sourceDrop)
      if (frames === undefined || source === undefined) {
        result.skipped.push({ label: line, issue: "invalidTiming" })
        continue
      }
      if (frames === 0 && hasTransition && edit!.toUpperCase() === "C") continue
      if (frames === 0) {
        result.skipped.push({ label: line, issue: "invalidTiming" })
        continue
      }
      result.rows.push({
        sequence: event.title,
        clip:
          (edit!.toUpperCase() === "C"
            ? event.from
            : (event.to ?? event.from)) ||
          event.sourceFile ||
          reel!,
        reel,
        track,
        event: event.id,
        edit,
        sourceIn,
        sourceOut,
        timelineIn,
        timelineOut,
        frames,
        frameRate: rate.fps,
        sourceMode: sourceDrop ? "DF" : "NDF",
        timelineMode: timelineDrop ? "DF" : "NDF",
        duration:
          (frames / rate.nominal) * (rate.fps.includes(".") ? 1.001 : 1),
      })
    }
  }
  return result
}
