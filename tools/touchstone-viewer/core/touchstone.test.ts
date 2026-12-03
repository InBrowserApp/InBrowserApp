import { describe, expect, it } from "vitest"
import { decibels, frequencyScale, magnitudeScale } from "./scale"
import { parseTouchstone } from "./touchstone"

function network(text: string, file: string) {
  const result = parseTouchstone(text, file)
  if (!("network" in result)) throw new Error(JSON.stringify(result))
  return result.network
}

describe("Touchstone network data", () => {
  it("reads RI with comments, mixed line endings, and alternate exponents", () => {
    const s1p = network(
      "\uFEFF! Example\r\n# MHz s Ri r 75\r1d2 .3 -.4 ! note\n200 +.2 -.1",
      "one.S1P"
    )
    expect(s1p).toEqual({
      ports: 1,
      traces: ["S11"],
      reference: [75],
      points: [
        { hz: 1e8, values: [[0.3, -0.4]] },
        { hz: 2e8, values: [[0.2, -0.1]] },
      ],
    })
    expect(decibels(s1p.points[0]!.values[0]!)).toBeCloseTo(-6.0206)
  })

  it("defaults to GHz, magnitude/angle and 50 ohms when the option line is empty", () => {
    const { points, reference } = network("#\n2 .5 90", "antenna.s1p")
    expect(reference).toEqual([50])
    expect(points[0]!.hz).toBe(2e9)
    expect(points[0]!.values[0]![0]).toBeCloseTo(0)
    expect(points[0]!.values[0]![1]).toBeCloseTo(0.5)
  })

  it("accepts reordered and omitted options and ignores later option lines", () => {
    const result = network(
      "# S R 100 GHz RI\n1 .3 .4\n# MHz S MA\n2 .5 0",
      "sample.s1p"
    )
    expect(result.reference).toEqual([100])
    expect(result.points).toEqual([
      { hz: 1e9, values: [[0.3, 0.4]] },
      { hz: 2e9, values: [[0.5, 0]] },
    ])
    expect(network("# RI\n2 0 0.5", "sample.s1p").points).toEqual([
      { hz: 2e9, values: [[0, 0.5]] },
    ])
  })

  it("recognizes a 1.x noise sweep starting at the final network frequency", () => {
    const result = network(
      "#\n2 .95 -26 3.57 157 .04 76 .66 -14\n2 .7 .64 69 .38",
      "amp.s2p"
    )
    expect(result.points).toHaveLength(1)
    expect(result.points[0]!.hz).toBe(2e9)
  })

  it("reads 1.x S21 before S12 and ignores the trailing noise sweep", () => {
    const result = network(
      [
        "[Version] 1.1",
        "# KHz S DB R 50 75",
        "1000 -6 0 -20 90",
        "-30 -90 -10 180",
        "2000 -12 0 -40 90 -50 90 -14 0",
        "900 2 .3 45 .1",
        "1900 2 .3 45 .1",
      ].join("\n"),
      "amp.s2p"
    )
    expect(result.traces).toEqual(["S11", "S21", "S12", "S22"])
    expect(result.reference).toEqual([50, 75])
    expect(result.points).toHaveLength(2)
    expect(result.points[0]!.values[1]![1]).toBeCloseTo(0.1)
    expect(result.points[0]!.values[2]![1]).toBeCloseTo(-0.0316228)
  })

  it("reads 2.x data order, continuation lines, and reference overrides", () => {
    const result = network(
      [
        "[Version] 2.1",
        "# Hz S RI R 50",
        "[Number of Ports] 2",
        "[Number of Frequencies] 1",
        "[Two-Port Data Order] 12_21",
        "[Matrix Format] Full",
        "[Reference] 75",
        "80",
        "[Begin Information]",
        "[Vendor] Test",
        "some prose",
        "[End Information]",
        "[Network Data]",
        "1000 1 0 2 0",
        "3 0 4 0",
        "[Noise Data]",
        "500 5 .4 25 .1",
        "[End]",
      ].join("\n"),
      "measurement.ts"
    )
    expect(result.traces).toEqual(["S11", "S12", "S21", "S22"])
    expect(result.reference).toEqual([75, 80])
    expect(result.points).toEqual([
      {
        hz: 1000,
        values: [
          [1, 0],
          [2, 0],
          [3, 0],
          [4, 0],
        ],
      },
    ])
  })

  it.each(["Lower", "Upper"])("expands a %s symmetric matrix", (matrix) => {
    const result = network(
      [
        "[Version] 2.0",
        "# Hz S RI",
        "[Number of Ports] 2",
        "[Two-Port Data Order] 21_12",
        "[Matrix Format] " + matrix,
        "[Number of Frequencies] 1",
        "[Network Data]",
        "90 .1 0 .2 0 .5 0",
        "[End]",
      ].join("\n"),
      "measurement.ts"
    )
    expect(result.traces).toEqual(["S11", "S21", "S12", "S22"])
    expect(result.reference).toEqual([50, 50])
    expect(result.points[0]!.values).toEqual([
      [0.1, 0],
      [0.2, 0],
      [0.2, 0],
      [0.5, 0],
    ])
  })

  it("uses the default two-port order for a vendor's omitted data-order keyword", () => {
    const result = network(
      "[Version] 2.0\n[Number of Ports] 2\n[Network Data]\n1 1 0 2 0 3 0 4 0",
      "data.ts"
    )
    expect(result.traces).toEqual(["S11", "S21", "S12", "S22"])
  })
})

describe("unexpected or incomplete Touchstone input", () => {
  it.each([
    ["[Version] 3.0", "wrong.s2p", "unsupported", 1],
    ["[Version] 2.1\n[Number of Ports] 3", "wrong.ts", "unsupported", 2],
    ["[Mixed-Mode Order] S1", "wrong.s2p", "unsupported", 1],
    ["# GHz Y RI R 50", "wrong.s2p", "unsupported", 1],
    ["# GHz S RI R 50", "wrong.ts", "unsupported", 1],
    ["1 .1 0", "wrong.s3p", "unsupported", 1],
    ["[Number of Frequencies] 0.5", "wrong.s2p", "invalid", 1],
    ["[Number of Frequencies] 0", "wrong.s2p", "invalid", 1],
    ["[Two-Port Data Order] 11_22", "wrong.s2p", "invalid", 1],
    ["[Matrix Format] sparse", "wrong.s2p", "invalid", 1],
    ["[Reference] nope", "wrong.s2p", "invalid", 1],
    ["[Reference] -1", "wrong.s2p", "invalid", 1],
    ["[Reference] 25\n1 1 0 1 0 1 0 1 0", "wrong.s2p", "invalid", 2],
    ["[End]", "wrong.s2p", "invalid", 1],
    ["1 .1 .2\n2 .3\n[End]", "wrong.s1p", "invalid", 3],
    ["# T Hz S RI", "wrong.s1p", "invalid", 1],
    ["# GHz S invalid", "wrong.s1p", "invalid", 1],
    ["# GHz S MA RR 75", "wrong.s1p", "invalid", 1],
    ["# GHz S MA R", "wrong.s1p", "invalid", 1],
    ["# GHz S MA R -1", "wrong.s1p", "invalid", 1],
    ["[Version] 2.0\n1 .1 0", "wrong.s1p", "invalid", 2],
    ["[Version] 2.0\n[Reference]\nnot-a-value", "wrong.s1p", "invalid", 3],
    ["1 bad 0", "wrong.s1p", "invalid", 1],
    ["1e308 .1 0", "wrong.s1p", "invalid", 1],
    ["2 .1 0\n1 .1 0", "wrong.s1p", "invalid", 2],
    ["1 -.1 0", "wrong.s1p", "invalid", 1],
    ["# Hz S Db\n1 1e308 0", "wrong.s1p", "invalid", 2],
    ["1 1 0 2 0 3 0 4 0\n2 1 0", "wrong.s2p", "invalid", 2],
    ["[Number of Frequencies] 2\n1 .1 0", "wrong.s1p", "invalid", 2],
    ["# GHz S RI R 1 2\n1 .1 0", "wrong.s1p", "invalid", 2],
  ] as const)("rejects %s in %s", (text, file, error, line) => {
    expect(parseTouchstone(text, file)).toEqual({ error, line })
  })

  it("disambiguates an empty file by its extension", () => {
    expect(parseTouchstone("", "empty.s1p")).toEqual({
      error: "invalid",
      line: 1,
    })
    expect(parseTouchstone("", "empty.ts")).toEqual({
      error: "unsupported",
      line: 1,
    })
  })
})

it("chooses frequency units and readable dB domains for all measurements", () => {
  expect([2e9, 2e6, 2e3, 2].map((hz) => frequencyScale(hz).unit)).toEqual([
    "GHz",
    "MHz",
    "kHz",
    "Hz",
  ])
  const points = [
    {
      hz: 0,
      values: [
        [1, 0],
        [0, 0],
      ] as const,
    },
  ].map((point) => ({ ...point, values: Array.from(point.values) }))
  expect(decibels([0, 0])).toBe(-Infinity)
  expect(magnitudeScale(points, [1])).toEqual([-10, -8, -6, -4, -2, 0])
  expect(magnitudeScale(points, [0, 1])[0]).toBeLessThan(0)
  expect(
    magnitudeScale(
      [
        {
          hz: 1,
          values: [
            [1, 0],
            [0.7, 0],
          ],
        },
      ],
      [0, 1]
    )
  ).toEqual([-4, -3, -2, -1, 0, 1])
})
