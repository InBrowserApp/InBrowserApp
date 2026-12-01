import { parseMidi, writeMidi } from "midi-file"
import type { MidiData, MidiEvent } from "midi-file"

export type TimedEvent = { tick: number; event: MidiEvent }
export type Track = { events: TimedEvent[]; end: number }
export type MidiSource = { format: 0 | 1; ppqn: number; tracks: Track[] }
export type MidiPart = {
  number: number
  name: string
  bytes: Uint8Array<ArrayBuffer>
}

export class MidiFileError extends Error {
  constructor(readonly code: "unreadable" | "timingRange") {
    super(code)
  }
}

const maxDelta = 0x0fff_ffff
export const defaults: MidiEvent[] = [
  { type: "setTempo", deltaTime: 0, microsecondsPerBeat: 500_000 },
  {
    type: "timeSignature",
    deltaTime: 0,
    numerator: 4,
    denominator: 4,
    metronome: 24,
    thirtyseconds: 8,
  },
  { type: "keySignature", deltaTime: 0, key: 0, scale: 0 },
]
const timingTypes = new Set(defaults.map((event) => event.type))
export const isTiming = ({ event }: TimedEvent) => timingTypes.has(event.type)
export const channel = (event: MidiEvent) =>
  "channel" in event && event.type !== "channelPrefix"
    ? event.channel
    : undefined

export function readMidi(bytes: Uint8Array): MidiSource {
  let data: MidiData
  try {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    let position = 0
    while (position < bytes.length) position += 8 + view.getUint32(position + 4)
    if (position !== bytes.length) throw new MidiFileError("unreadable")
    data = parseMidi(bytes)
  } catch {
    throw new MidiFileError("unreadable")
  }

  const { header, tracks } = data
  const ppqn = header.ticksPerBeat
  if (
    (header.format !== 0 && header.format !== 1) ||
    !ppqn ||
    !tracks.length ||
    tracks.length !== header.numTracks ||
    (header.format === 0 && tracks.length !== 1)
  )
    throw new MidiFileError("unreadable")

  return {
    format: header.format,
    ppqn,
    tracks: tracks.map((track) => {
      let end = 0
      if (track.at(-1)?.type !== "endOfTrack")
        throw new MidiFileError("unreadable")
      const events = track.map((event, index) => {
        if (
          event.deltaTime < 0 ||
          event.deltaTime > maxDelta ||
          (event.type === "endOfTrack" && index !== track.length - 1) ||
          (event.type === "setTempo" && event.microsecondsPerBeat === 0)
        )
          throw new MidiFileError("unreadable")
        end += event.deltaTime
        return { tick: end, event }
      })
      events.pop()
      return { events, end }
    }),
  }
}

function fileMetaPriority(event: MidiEvent) {
  if (event.type === "sequenceNumber") return -2
  return event.type === "smpteOffset" ? -1 : 0
}

export function exportMidi(format: 0 | 1, ppqn: number, tracks: Track[]) {
  if (tracks.length > 0xffff) throw new MidiFileError("timingRange")
  return Uint8Array.from(
    writeMidi(
      {
        header: { format, ticksPerBeat: ppqn, numTracks: tracks.length },
        tracks: tracks.map(({ events, end }) => {
          let previous = 0
          return [
            ...events,
            {
              tick: end,
              event: { type: "endOfTrack", deltaTime: 0 } satisfies MidiEvent,
            },
          ]
            .sort(
              (left, right) =>
                left.tick - right.tick ||
                fileMetaPriority(left.event) - fileMetaPriority(right.event)
            )
            .map(({ tick, event }) => {
              const deltaTime = tick - previous
              if (deltaTime > maxDelta) throw new MidiFileError("timingRange")
              previous = tick
              return { ...event, deltaTime }
            })
        }),
      },
      { running: false }
    )
  )
}

const utf8 = new TextDecoder("utf-8", { fatal: true })

function trackName(track: Track) {
  const name = track.events.find(
    ({ event }) => event.type === "trackName"
  )?.event
  if (name?.type !== "trackName") return ""
  try {
    return utf8.decode(
      Uint8Array.from(name.text, (character) => character.charCodeAt(0))
    )
  } catch {
    return name.text
  }
}

function splitChannels(track: Track, ppqn: number) {
  const fileMetadata = new Set(["portPrefix", "sequenceNumber", "smpteOffset"])
  const channels = new Set<number>()
  for (const { event } of track.events) {
    const value = channel(event)
    if (value !== undefined) channels.add(value)
  }
  return [...channels]
    .sort((a, b) => a - b)
    .map((value) => {
      let prefix: number | undefined
      const events = track.events.filter((item) => {
        const { event } = item
        if (event.type === "channelPrefix") {
          prefix = event.channel
          return false
        }
        const current = channel(event)
        if (current !== undefined) {
          prefix = undefined
          return current === value
        }
        return (
          isTiming(item) ||
          fileMetadata.has(event.type) ||
          prefix === undefined ||
          prefix === value
        )
      })
      return {
        number: value + 1,
        name: "",
        bytes: exportMidi(0, ppqn, [{ end: track.end, events }]),
      }
    })
}

export function splitMidi(source: MidiSource): MidiPart[] {
  if (source.format === 0) return splitChannels(source.tracks[0]!, source.ppqn)

  const globalTiming = (item: TimedEvent) =>
    isTiming(item) || item.event.type === "smpteOffset"
  const timing = source.tracks.flatMap(({ events }) =>
    events.filter(globalTiming)
  )
  const timingEnd = timing.reduce((end, { tick }) => Math.max(end, tick), 0)
  return source.tracks.flatMap((track, index) => {
    if (!track.events.some(({ event }) => channel(event) !== undefined))
      return []
    return [
      {
        number: index + 1,
        name: trackName(track),
        bytes: exportMidi(0, source.ppqn, [
          {
            end: Math.max(track.end, timingEnd),
            events: [
              ...timing,
              ...track.events.filter((item) => !globalTiming(item)),
            ],
          },
        ]),
      },
    ]
  })
}
