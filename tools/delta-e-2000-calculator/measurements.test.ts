import { describe, expect, it } from "vitest"

import { deltaE2000 } from "./delta-e"
import {
  example,
  parseMeasurements,
  resultsCsv,
  statusFor,
} from "./measurements"

import type { Lab } from "./delta-e"

describe("CIEDE2000", () => {
  it("matches the Sharma, Wu, and Dalal reference cases", () => {
    const references: [Lab, Lab, number][] = [
      [[50, 2.6772, -79.7751], [50, 0, -82.7485], 2.0425],
      [[50, 0, 0], [50, -1, 2], 2.3669],
      [[50, -1, 2], [50, 0, 0], 2.3669],
      [[50, 2.49, -0.001], [50, -2.49, 0.001], 7.1792],
      [[50, 2.49, -0.001], [50, -2.49, 0.0011], 7.2195],
      [[50, -0.001, 2.49], [50, 0.001, -2.49], 4.8045],
      [[50, -0.001, 2.49], [50, 0.0011, -2.49], 4.7461],
      [[50, 2.5, 0], [73, 25, -18], 27.1492],
    ]
    for (const [target, measured, expected] of references) {
      expect(deltaE2000(target, measured)).toBeCloseTo(expected, 4)
    }
    expect(deltaE2000([50, 0, 0], [50, 0, 0])).toBe(0)
  })

  it("uses full precision and includes results equal to the tolerance", () => {
    expect(statusFor(2, 2)).toBe("within")
    expect(statusFor(2.00001, 2)).toBe("above")
    expect(statusFor(null, 2)).toBe("invalidLab")
  })
})

describe("batch Lab input", () => {
  it("reads reordered columns, TSV and decimal commas", () => {
    const input = [
      "measured b*\ttarget l*\ttarget a*\ttarget b*\tmeasured l*\tmeasured a*\tsample",
      "-82,7485\t50\t2,6772\t-79,7751\t50\t0\tBlue",
    ].join("\n")
    const result = parseMeasurements(input)
    expect(result).toMatchObject({
      kind: "rows",
      measurements: [
        {
          row: 2,
          sample: "Blue",
          values: [50, 2.6772, -79.7751, 50, 0, -82.7485],
        },
      ],
    })
    if (result.kind !== "rows") throw new Error("Expected parsed samples")
    expect(result.measurements[0]?.delta).toBeCloseTo(2.0425, 4)
    const report = parseMeasurements(resultsCsv(result.measurements, 2))
    expect(report).toMatchObject({
      kind: "rows",
      measurements: [
        {
          values: result.measurements[0]?.values,
          delta: result.measurements[0]?.delta,
        },
      ],
    })
  })

  it("preserves blank TSV cells and uses the header even in a ragged batch", () => {
    const header =
      "\ttarget_l\ttarget_a\ttarget_b\tmeasured_l\tmeasured_a\tmeasured_b"
    const valid = "17\t50\t0\t0\t50\t0\t0"
    const missing = "18\t50\t0\t0\t50\t0\t"
    const source = [
      header,
      valid,
      missing,
      ...Array.from({ length: 10 }, () => "Incomplete"),
    ].join("\n")
    const parsed = parseMeasurements(source)
    if (parsed.kind !== "rows") throw new Error("Expected parsed TSV samples")
    expect(parsed.measurements).toHaveLength(12)
    expect(parsed.measurements[0]).toMatchObject({
      values: [50, 0, 0, 50, 0, 0],
      delta: 0,
    })
    expect(parsed.measurements[1]).toMatchObject({
      values: ["50", "0", "0", "50", "0", ""],
      delta: null,
    })
    expect(
      parsed.measurements.slice(1).every(({ delta }) => delta === null)
    ).toBe(true)
  })

  it("does not calculate from ambiguous headers or overflow cells", () => {
    const duplicated = example
      .split("\n")
      .map((line, index) => (index === 0 ? `${line},target L*` : `${line},50`))
      .join("\n")
    expect(parseMeasurements(duplicated)).toEqual({
      kind: "missingColumns",
      columns: ["target_l"],
    })
    expect(
      parseMeasurements(example + "\nExtra,50,0,0,50,0,1,2")
    ).toMatchObject({
      kind: "rows",
      measurements: expect.arrayContaining([
        {
          row: 5,
          sample: "Extra",
          values: ["50", "0", "0", "50", "0", "1"],
          delta: null,
        },
      ]),
    })
  })

  it("keeps invalid value rows and signals invalid CSV structure separately", () => {
    const source = example + "\nBad,50,0,,50,0,0"
    const parsed = parseMeasurements(source)
    if (parsed.kind !== "rows") throw new Error("Expected parsed samples")
    expect(parsed.measurements).toHaveLength(4)
    expect(parsed.measurements[3]).toMatchObject({
      row: 5,
      sample: "Bad",
      delta: null,
    })
    expect(resultsCsv(parsed.measurements, 2)).toContain(
      "5,Bad,50,0,,50,0,0,2,,invalid\r\n"
    )
    expect(parseMeasurements("sample,target_l\nBlue,50")).toMatchObject({
      kind: "missingColumns",
    })
    expect(parseMeasurements('sample,target_l\n"Blue,50')).toMatchObject({
      kind: "badRecord",
    })
  })
})
