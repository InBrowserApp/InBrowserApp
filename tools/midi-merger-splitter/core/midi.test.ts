import { parseMidi, writeMidi } from "midi-file"
import type { MidiEvent, MidiHeader } from "midi-file"
import { describe, expect, it } from "vitest"
import { exportMidi, readMidi, splitMidi } from "./midi"
import { mergeMidi } from "./merge"

const end = (deltaTime = 0): MidiEvent => ({ type: "endOfTrack", deltaTime })
const tempo = (microsecondsPerBeat: number, deltaTime = 0): MidiEvent => ({
  type: "setTempo",
  deltaTime,
  microsecondsPerBeat,
})
const noteOn = (
  channel: number,
  noteNumber: number,
  deltaTime = 0
): MidiEvent => ({
  type: "noteOn",
  channel,
  noteNumber,
  deltaTime,
  velocity: 80,
})
const noteOff = (
  channel: number,
  noteNumber: number,
  deltaTime = 0
): MidiEvent => ({
  type: "noteOff",
  channel,
  noteNumber,
  deltaTime,
  velocity: 0,
})

function smf(tracks: MidiEvent[][], header: Partial<MidiHeader> = {}) {
  return Uint8Array.from(
    writeMidi({
      header: {
        format: 1,
        ticksPerBeat: 480,
        numTracks: tracks.length,
        ...header,
      },
      tracks,
    })
  )
}

function timed(track: MidiEvent[]) {
  let tick = 0
  return track.map((event) => ({ ...event, tick: (tick += event.deltaTime) }))
}

describe("read Standard MIDI Files", () => {
  it("rejects invalid chunk lengths instead of accepting truncated data", () => {
    expect(() => readMidi(new Uint8Array([1, 2, 3]))).toThrow("unreadable")
    const broken = smf([[noteOn(0, 60), end()]])
    new DataView(broken.buffer).setUint32(18, 10_000)
    expect(() => readMidi(broken)).toThrow("unreadable")
    const wrongMagic = smf([[end()]])
    wrongMagic[0] = 0x42
    expect(() => readMidi(wrongMagic)).toThrow("unreadable")
  })

  it("rejects unsupported time bases, formats and inconsistent track counts", () => {
    expect(() => readMidi(smf([[end()]], { format: 2 }))).toThrow("unreadable")
    expect(() =>
      readMidi(
        smf([[end()]], {
          ticksPerBeat: undefined,
          framesPerSecond: 25,
          ticksPerFrame: 40,
        })
      )
    ).toThrow("unreadable")
    expect(() => readMidi(smf([]))).toThrow("unreadable")
    expect(() => readMidi(smf([[end()], [end()]], { format: 0 }))).toThrow(
      "unreadable"
    )
    const mismatch = smf([[end()]])
    mismatch[11] = 2
    expect(() => readMidi(mismatch)).toThrow("unreadable")
  })

  it("rejects malformed track timing", () => {
    expect(() => readMidi(smf([[noteOn(0, 60)]]))).toThrow("unreadable")
    expect(() => readMidi(smf([[end(), noteOn(0, 60), end()]]))).toThrow(
      "unreadable"
    )
    expect(() => readMidi(smf([[tempo(0), end()]]))).toThrow("unreadable")
    const tooLong = smf([[noteOn(0, 60, 0x1000_0000), end()]])
    expect(() => readMidi(tooLong)).toThrow("unreadable")
    tooLong[22] = 0x88
    expect(() => readMidi(tooLong)).toThrow("unreadable")
  })
})

describe("merge MIDI files in order", () => {
  it("keeps track notes, trailing silence and tempo on the common tick grid", () => {
    const first = readMidi(
      smf(
        [
          [tempo(640_000), tempo(700_000, 96), end(144)],
          [
            { type: "trackName", text: "Opening", deltaTime: 2 },
            noteOn(2, 60),
            noteOff(2, 60, 94),
            end(),
          ],
        ],
        { ticksPerBeat: 96 }
      )
    )
    const second = readMidi(
      smf([[noteOn(3, 67, 60), noteOff(3, 67, 240), end(60)]])
    )
    const merged = parseMidi(mergeMidi([first, second]))

    expect(merged.header).toMatchObject({
      format: 1,
      ticksPerBeat: 480,
      numTracks: 3,
    })
    expect(
      timed(merged.tracks[0]!).filter((event) => event.type === "setTempo")
    ).toEqual([
      expect.objectContaining({ tick: 0, microsecondsPerBeat: 640_000 }),
      expect.objectContaining({ tick: 480, microsecondsPerBeat: 700_000 }),
      expect.objectContaining({ tick: 1200, microsecondsPerBeat: 500_000 }),
    ])
    expect(timed(merged.tracks[0]!).at(-1)).toMatchObject({
      tick: 1560,
      type: "endOfTrack",
    })
    expect(timed(merged.tracks[1]!)[0]).toMatchObject({
      tick: 0,
      type: "trackName",
      text: "Opening",
    })
    expect(timed(merged.tracks[1]!)[1]).toMatchObject({
      tick: 10,
      type: "noteOn",
      noteNumber: 60,
    })
    expect(timed(merged.tracks[2]!)[0]).toMatchObject({
      tick: 1260,
      type: "noteOn",
      noteNumber: 67,
    })
  })

  it("resets shared channel state before the following source on the same port", () => {
    const mark = {
      type: "smpteOffset",
      frameRate: 25,
      hour: 1,
      min: 0,
      sec: 0,
      frame: 0,
      subFrame: 0,
      deltaTime: 0,
    } as const
    const port = { type: "portPrefix", port: 1, deltaTime: 0 } as const
    const first = readMidi(
      smf([
        [
          { type: "sequenceNumber", deltaTime: 0, number: 10 },
          mark,
          port,
          {
            type: "controller",
            deltaTime: 0,
            channel: 0,
            controllerType: 7,
            value: 0,
          },
          { type: "pitchBend", deltaTime: 0, channel: 0, value: 4096 },
          {
            type: "programChange",
            deltaTime: 0,
            channel: 0,
            programNumber: 40,
          },
          noteOn(0, 60),
          noteOff(0, 60, 480),
          end(),
        ],
      ])
    )
    const second = readMidi(
      smf([
        [
          { type: "sequenceNumber", deltaTime: 0, number: 20 },
          mark,
          port,
          noteOn(0, 67),
          noteOff(0, 67, 480),
          end(),
        ],
      ])
    )
    const result = parseMidi(mergeMidi([first, second]))
    expect(result.tracks[0]?.slice(0, 2)).toEqual([
      expect.objectContaining({
        type: "sequenceNumber",
        number: 10,
        deltaTime: 0,
      }),
      expect.objectContaining({ type: "smpteOffset", deltaTime: 0 }),
    ])
    expect(
      result.tracks.flat().filter((event) => event.type === "sequenceNumber")
    ).toHaveLength(1)
    expect(timed(result.tracks[2]!)).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ type: "portPrefix", port: 1, tick: 0 }),
        expect.objectContaining({
          type: "controller",
          controllerType: 7,
          value: 100,
          tick: 480,
        }),
        expect.objectContaining({ type: "pitchBend", value: 0, tick: 480 }),
        expect.objectContaining({
          type: "programChange",
          programNumber: 0,
          tick: 480,
        }),
      ])
    )
    expect(
      timed(result.tracks[2]!).find((event) => event.type === "noteOn")
    ).toMatchObject({ tick: 480, noteNumber: 67 })
  })

  it("chooses a standard resolution if the exact shared resolution is too high", () => {
    const first = readMidi(
      smf([[noteOn(0, 60), noteOff(0, 60, 127), end()]], { ticksPerBeat: 127 })
    )
    const second = readMidi(
      smf([[noteOn(0, 67), noteOff(0, 67, 256), end()]], { ticksPerBeat: 656 })
    )
    const result = parseMidi(mergeMidi([first, second]))
    expect(result.header.ticksPerBeat).toBe(0x7fff)
    expect(
      timed(result.tracks[2]!).find((event) => event.type === "programChange")
    ).toMatchObject({ tick: 0x7fff })
    expect(result.tracks[2]!.some((event) => event.type === "portPrefix")).toBe(
      false
    )
  })

  it("retains setup for a following source containing only controller events", () => {
    const first = readMidi(smf([[noteOn(0, 60), noteOff(0, 60, 480), end()]]))
    const second = readMidi(
      smf([
        [
          {
            type: "controller",
            deltaTime: 0,
            channel: 0,
            controllerType: 7,
            value: 90,
          },
          end(),
        ],
      ])
    )
    const result = parseMidi(mergeMidi([first, second]))
    expect(
      result.tracks[2]?.some((event) => event.type === "programChange")
    ).toBe(true)
    expect(result.tracks[3]?.[0]).toMatchObject({
      type: "controller",
      value: 90,
    })
  })

  it("reports output beyond the track count or MIDI delta range", () => {
    expect(() =>
      exportMidi(
        1,
        480,
        Array.from({ length: 0x10000 }, () => ({ events: [], end: 0 }))
      )
    ).toThrow("timingRange")
    expect(() =>
      exportMidi(0, 480, [{ events: [], end: 0x1000_0000 }])
    ).toThrow("timingRange")
  })
})

describe("split MIDI files", () => {
  it("copies timing and start offset into every original performance track", () => {
    const mark = {
      type: "smpteOffset",
      frameRate: 25,
      hour: 1,
      min: 0,
      sec: 0,
      frame: 0,
      subFrame: 0,
      deltaTime: 0,
    } as const
    const midi = readMidi(
      smf([
        [
          mark,
          tempo(600_000),
          {
            type: "timeSignature",
            deltaTime: 0,
            numerator: 3,
            denominator: 4,
            metronome: 24,
            thirtyseconds: 8,
          },
          { type: "keySignature", deltaTime: 0, key: -1, scale: 0 },
          tempo(560_000, 800),
          end(),
        ],
        [
          { type: "trackName", deltaTime: 0, text: "Melody" },
          noteOn(0, 64, 60),
          noteOff(0, 64, 400),
          end(),
        ],
        [
          { type: "trackName", deltaTime: 0, text: "Étage" },
          tempo(500_000),
          noteOn(1, 48),
          noteOff(1, 48, 400),
          end(),
        ],
        [noteOn(2, 32), noteOff(2, 32, 400), end()],
      ])
    )

    const parts = splitMidi(midi)
    expect(parts.map(({ name, number }) => [number, name])).toEqual([
      [2, "Melody"],
      [3, "Étage"],
      [4, ""],
    ])
    for (const part of parts) {
      const output = parseMidi(part.bytes)
      expect(output.header.format).toBe(0)
      expect(
        output.tracks[0]!.filter((event) => event.type === "smpteOffset")
      ).toHaveLength(1)
      expect(
        output.tracks[0]!.filter((event) => event.type === "setTempo")
      ).toHaveLength(3)
      expect(
        output.tracks[0]!.filter((event) => event.type === "noteOn")
      ).toHaveLength(1)
      expect(timed(output.tracks[0]!).at(-1)).toMatchObject({ tick: 800 })
    }
  })

  it("splits a Type 0 track by channel without leaking scoped metadata", () => {
    const source = readMidi(
      smf(
        [
          [
            tempo(600_000),
            { type: "channelPrefix", deltaTime: 0, channel: 1 },
            { type: "portPrefix", deltaTime: 0, port: 2 },
            { type: "instrumentName", deltaTime: 0, text: "Bass instrument" },
            tempo(650_000),
            noteOn(1, 48),
            noteOn(0, 64, 120),
            noteOff(0, 64, 160),
            noteOff(1, 48, 160),
            end(),
          ],
        ],
        { format: 0 }
      )
    )
    const [melody, bass] = splitMidi(source)
    expect([melody?.number, bass?.number]).toEqual([1, 2])
    expect(
      parseMidi(melody!.bytes).tracks[0]!.find(
        (event) => event.type === "instrumentName"
      )
    ).toBeUndefined()
    expect(
      parseMidi(bass!.bytes).tracks[0]!.find(
        (event) => event.type === "instrumentName"
      )
    ).toMatchObject({ text: "Bass instrument" })
    expect(
      parseMidi(melody!.bytes).tracks[0]!.filter(
        (event) => event.type === "setTempo"
      )
    ).toHaveLength(2)
    expect(
      parseMidi(melody!.bytes).tracks[0]!.find(
        (event) => event.type === "portPrefix"
      )
    ).toMatchObject({ port: 2 })
    expect(
      timed(parseMidi(melody!.bytes).tracks[0]!).find(
        (event) => event.type === "noteOn"
      )
    ).toMatchObject({ tick: 120, channel: 0 })
    expect(splitMidi(readMidi(smf([[end()]], { format: 0 })))).toEqual([])
  })
})
