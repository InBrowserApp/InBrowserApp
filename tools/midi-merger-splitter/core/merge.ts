import { channel, defaults, exportMidi, isTiming } from "./midi"
import type { MidiSource, TimedEvent, Track } from "./midi"
import type { MidiEvent } from "midi-file"

const maxPpqn = 0x7fff
const fileMeta = new Set(["sequenceNumber", "smpteOffset"])
const resetControllers = [
  [120, 0],
  [121, 0],
  [0, 0],
  [32, 0],
  [7, 100],
  [10, 64],
  [11, 127],
  [64, 0],
] as const

function greatestCommonDivisor(a: number, b: number): number {
  return b ? greatestCommonDivisor(b, a % b) : a
}

function commonResolution(sources: MidiSource[]) {
  let resolution = 1
  for (const { ppqn } of sources) {
    resolution = (resolution / greatestCommonDivisor(resolution, ppqn)) * ppqn
    if (resolution > maxPpqn) return maxPpqn
  }
  return resolution
}

function usedChannels(source: MidiSource) {
  const routes = new Map<number, Set<number>>()
  for (const track of source.tracks) {
    let port = 0
    for (const { event } of track.events) {
      if (event.type === "portPrefix") port = event.port
      const value = channel(event)
      if (value === undefined) continue
      const channels = routes.get(port) ?? new Set<number>()
      channels.add(value)
      routes.set(port, channels)
    }
  }
  return routes
}

function resetChannel(channel: number): MidiEvent[] {
  return [
    ...resetControllers.map(([controllerType, value]) => ({
      type: "controller" as const,
      deltaTime: 0,
      channel,
      controllerType,
      value,
    })),
    { type: "pitchBend", deltaTime: 0, channel, value: 0 },
    { type: "programChange", deltaTime: 0, channel, programNumber: 0 },
  ]
}

function boundarySetup(
  routes: Map<number, Set<number>>,
  previous: Map<number, Set<number>>,
  tick: number
) {
  const tracks: Track[] = []
  for (const [port, channels] of routes) {
    const before = previous.get(port) ?? new Set<number>()
    const resets = [...channels]
      .filter((value) => before.has(value))
      .flatMap(resetChannel)
    if (resets.length) {
      const events: TimedEvent[] = resets.map((event) => ({ tick, event }))
      if (port)
        events.unshift({
          tick: 0,
          event: { type: "portPrefix", deltaTime: 0, port },
        })
      tracks.push({ events, end: tick })
    }
    for (const value of channels) before.add(value)
    previous.set(port, before)
  }
  return tracks
}

export function mergeMidi(sources: MidiSource[]) {
  const ppqn = commonResolution(sources)
  const timing: TimedEvent[] = []
  const tracks: Track[] = []
  const previousChannels = new Map<number, Set<number>>()
  let offset = 0

  for (const [index, source] of sources.entries()) {
    const at = (tick: number) =>
      offset + Math.round((tick * ppqn) / source.ppqn)
    const originalTiming = source.tracks.flatMap(({ events }) =>
      events.filter(isTiming)
    )
    for (const event of defaults) {
      if (
        !originalTiming.some(
          (item) => item.tick === 0 && item.event.type === event.type
        )
      ) {
        timing.push({ tick: offset, event })
      }
    }
    for (const item of originalTiming)
      timing.push({ tick: at(item.tick), event: item.event })
    if (index === 0) {
      for (const track of source.tracks) {
        for (const item of track.events) {
          if (
            item.tick === 0 &&
            fileMeta.has(item.event.type) &&
            !timing.some(({ event }) => event.type === item.event.type)
          ) {
            timing.push(item)
          }
        }
      }
    }

    // Put resets before the new performance tracks so each source starts with
    // a fresh program and common controller state on shared MIDI outputs.
    tracks.push(
      ...boundarySetup(usedChannels(source), previousChannels, offset)
    )
    for (const track of source.tracks) {
      const events = track.events.filter(
        (item) => !isTiming(item) && !fileMeta.has(item.event.type)
      )
      if (events.every(({ event }) => event.type === "trackName")) continue
      tracks.push({
        end: at(track.end),
        events: events.map(({ tick, event }) => ({
          tick: event.type === "trackName" ? 0 : at(tick),
          event,
        })),
      })
    }
    offset = at(
      source.tracks.reduce((end, track) => Math.max(end, track.end), 0)
    )
  }
  return exportMidi(1, ppqn, [{ events: timing, end: offset }, ...tracks])
}
