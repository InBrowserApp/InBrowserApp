import { describe, expect, it } from "vitest"

import { buildDiagram } from "./diagram"
import { parseWaveform, waveJson } from "./waveform"
import type { Signal } from "./waveform"

function signal(name: string, waveform: string): Signal {
  const parsed = parseWaveform(waveform)
  if (parsed.kind !== "valid") throw new Error("Expected a valid waveform")
  return { name, wave: parsed.wave, states: parsed.states }
}

describe("digital waveforms", () => {
  it("normalizes state symbols and treats a leading repeat as unknown", () => {
    expect(parseWaveform(" . Z . x 0 1 . ")).toEqual({
      kind: "valid",
      wave: "xz.x01.",
      states: ["x", "z", "z", "x", "0", "1", "1"],
    })
    expect(parseWaveform("0...1")).toEqual({
      kind: "valid",
      wave: "0...1",
      states: ["0", "0", "0", "0", "1"],
    })
  })

  it("distinguishes editable blank fields from unsupported symbols", () => {
    expect(parseWaveform("  \t  ")).toEqual({ kind: "empty" })
    expect(parseWaveform("0p9.bar")).toEqual({ kind: "invalid" })
  })

  it("exports only the flat WaveJSON signal keys with normalized syntax", () => {
    expect(JSON.parse(waveJson([signal("DATA & CLK", ". Z . 1")]))).toEqual({
      signal: [{ name: "DATA & CLK", wave: "xz.1" }],
    })
  })
})

describe("diagram geometry", () => {
  it("aligns transitions and unknown regions to the common time slots", () => {
    const graph = buildDiagram([signal("CLK", "01"), signal("DATA", "x.0z.1")])
    const [clock, data] = graph.lanes
    expect(graph.ticks.map(({ index }) => index)).toEqual([0, 1, 2, 3, 4, 5, 6])
    expect(clock?.known).toBe("M104 76.5H148V56.5H192")
    expect(data?.unknown).toBe("M104 99.5H192V119.5H104Z")
    expect(data?.impedance).toBe("M236 109.5H324")
    expect(data?.known).toBe("M192 119.5H236M324 99.5H368")
    expect(graph.width).toBe(390)
  })

  it("uses legible final ticks for long signals and reserves room for names", () => {
    const name = "时序图长名称十二字符测试"
    const graph = buildDiagram([signal(name, "1".repeat(65))])
    expect(graph.ticks.slice(0, 4).map(({ index }) => index)).toEqual([
      0, 3, 6, 9,
    ])
    const first = graph.ticks[0]!
    const last = graph.ticks.at(-1)!
    expect(last.index).toBe(65)
    expect(first.x).toBeGreaterThanOrEqual(Array.from(name).length * 13)
    expect(graph.lanes[0]?.known).toBe(`M${first.x} 56.5H${last.x}`)
  })
})
