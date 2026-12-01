import { SaxesParser, type SaxesTagNS } from "saxes"
import {
  formatUtc,
  offsetTicks,
  precisionOf,
  readInstant,
  readOffset,
  ticksOf,
  units,
  type Instant,
  type Precision,
  type Unit,
} from "./instant"

type LoadError = "invalid" | "invalidTime" | "empty"
export class TrackTimeError extends Error {
  constructor(readonly kind: LoadError) {
    super(kind)
  }
}

type Span = { start: number; end: number }
type TimedSpan = Span & { ticks: bigint }

export type Track = {
  xml: string
  times: TimedSpan[]
  precision: Precision
  min: bigint
  max: bigint
}

export type Adjustment =
  | { mode: "offset"; offset: string; unit: Unit }
  | { mode: "anchor"; anchor: string }

export type Correction = { format: (ticks: bigint) => string }

const trackTimePath = ["gpx", "trk", "trkseg", "trkpt", "time"]
const namespace1 = "http://www.topografix.com/GPX/1/1"
const namespace0 = "http://www.topografix.com/GPX/1/0"

export function readTrack(xml: string): Track {
  const parser = new SaxesParser({ xmlns: true })
  const path: SaxesTagNS[] = []
  const stamps: (Span & { instant: Instant })[] = []
  let rootNamespace = ""
  let current: { start: number; text: string } | undefined
  let digits = 0
  parser.on("error", () => {
    throw new TrackTimeError("invalid")
  })
  parser.on("opentag", (tag) => {
    if (current) throw new TrackTimeError("invalidTime")
    if (!path.length) {
      if (
        tag.local !== "gpx" ||
        (tag.uri && tag.uri !== namespace1 && tag.uri !== namespace0)
      )
        throw new TrackTimeError("invalid")
      rootNamespace = tag.uri
    }
    path.push(tag)
    if (
      path.length === trackTimePath.length &&
      path.every(
        (item, index) =>
          item.local === trackTimePath[index] && item.uri === rootNamespace
      )
    ) {
      current = { start: parser.position, text: "" }
    }
  })
  function content(value: string) {
    if (current) current.text += value
  }
  parser.on("text", content)
  parser.on("cdata", content)
  parser.on("closetag", () => {
    if (current) {
      const instant = readInstant(current.text)
      if (!instant) throw new TrackTimeError("invalidTime")
      const end = xml.lastIndexOf("</", parser.position - 1)
      stamps.push({ start: current.start, end, instant })
      digits = Math.max(digits, instant.fraction.length)
      current = undefined
    }
    path.pop()
  })
  parser.write(xml).close()
  if (!stamps.length) throw new TrackTimeError("empty")

  const precision = precisionOf(digits)
  let min = ticksOf(stamps[0]!.instant, precision)
  let max = min
  const times = stamps.map(({ start, end, instant }) => {
    const ticks = ticksOf(instant, precision)
    if (ticks < min) min = ticks
    if (ticks > max) max = ticks
    return { start, end, ticks }
  })
  return { xml, times, precision, min, max }
}

const firstSupportedSecond = BigInt(Date.parse("0001-01-01T00:00:00Z") / 1000)
const nextUnsupportedSecond = BigInt(
  Date.parse("+010000-01-01T00:00:00Z") / 1000
)

export function correction(
  track: Track,
  input: Adjustment
): Correction | "offsetInvalid" | "anchorInvalid" | "range" {
  const offset = input.mode === "offset" ? readOffset(input.offset) : undefined
  if (input.mode === "offset" && !offset) return "offsetInvalid"
  const anchorText =
    input.mode === "anchor"
      ? input.anchor.trim().replace(" ", "T").replace(/Z$/, "")
      : ""
  const target =
    input.mode === "anchor"
      ? readInstant(
          anchorText + (/T\d{2}:\d{2}$/.test(anchorText) ? ":00Z" : "Z")
        )
      : undefined
  if (input.mode === "anchor" && !target) return "anchorInvalid"

  const precision = precisionOf(
    Math.max(
      track.precision.digits,
      offset?.fraction.length ?? 0,
      target?.fraction.length ?? 0
    )
  )
  const factor = precision.scale / track.precision.scale
  const delta =
    input.mode === "offset"
      ? offsetTicks(offset!, precision) * units[input.unit]
      : ticksOf(target!, precision) - track.times[0]!.ticks * factor

  if (
    track.min * factor + delta < firstSupportedSecond * precision.scale ||
    track.max * factor + delta >= nextUnsupportedSecond * precision.scale
  )
    return "range"

  return { format: (ticks) => formatUtc(ticks * factor + delta, precision) }
}

export function writeShifted(track: Track, shift: Correction) {
  const parts: string[] = []
  let cursor = 0
  for (const { start, end, ticks } of track.times) {
    parts.push(track.xml.slice(cursor, start), shift.format(ticks))
    cursor = end
  }
  parts.push(track.xml.slice(cursor))
  return parts
    .join("")
    .replace(
      /^(\uFEFF?<\?xml\s[^?]*?\bencoding\s*=\s*)(["'])[^"']+\2/i,
      "$1$2UTF-8$2"
    )
}
