import { describe, expect, it } from "vitest"
import { convertNmea } from "./nmea"
import { example } from "./example"

const gga = (time: string, altitude = "14.2") =>
  `$GPGGA,${time},3341.1600,S,15112.8400,E,1,09,1.1,${altitude},M,0.0,M,,`

const rmc = (time: string, date: string) =>
  `$GNRMC,${time},A,3341.1600,S,15112.8400,E,0.0,,${date},,,A`

function checked(sentence: string) {
  let value = 0
  for (const char of sentence.slice(1)) value ^= char.charCodeAt(0)
  return `${sentence}*${value.toString(16).padStart(2, "0")}`
}

describe("NMEA to GPX", () => {
  it("reads checksum-valid sentences in a serial capture without line endings", () => {
    const result = convertNmea(
      [rmc("120000", "170526"), gga("120000"), rmc("120001", "170526")]
        .map(checked)
        .join(""),
      30
    )
    expect(result.points).toBe(2)
    expect(result.segments[0]?.[0]?.elevation).toBe(14.2)
    expect(result.diagnostics).toEqual([])
  })

  it("uses the matched RMC date to distinguish a clock reset from midnight", () => {
    const result = convertNmea(
      [rmc("230000", "170526"), gga("010000"), rmc("010000", "170526")].join(
        "\n"
      ),
      30
    )
    expect(result.points).toBe(2)
    expect(result.segments[1]?.[0]).toMatchObject({
      elevation: 14.2,
      time: "2026-05-17T01:00:00.000Z",
    })
    expect(result.diagnostics).toEqual([
      { kind: "backward", line: 2, seconds: 79200 },
    ])
  })

  it("combines matched RMC and GGA and splits at clock discontinuities", () => {
    const result = convertNmea(example, 30)
    expect(result.points).toBe(6)
    expect(result.segments.map((segment) => segment.length)).toEqual([2, 2, 2])
    expect(result.segments[0]?.[0]).toMatchObject({
      lat: 47.61033333333334,
      lon: -122.332,
      elevation: 48.3,
      time: "2026-05-17T16:20:01.000Z",
    })
    expect(
      result.diagnostics.map(({ kind, line, seconds }) => [kind, line, seconds])
    ).toEqual([
      ["invalidFix", 5, undefined],
      ["gap", 6, 40],
      ["backward", 9, 7],
    ])
  })

  it("anchors undated fixes before and after midnight using RMC and validates checksums", () => {
    const result = convertNmea(
      [
        "timestamp " + checked(gga("235959.50", "-22.4")),
        checked(gga("000000.50")),
        checked(rmc("000000.50", "010326")),
        gga("000001.00") + "*XY",
        checked(gga("000002.625")),
        "$GPGSV,4,1",
      ].join("\r\n"),
      30
    )
    expect(result.segments).toHaveLength(1)
    expect(
      result.segments[0]?.map(({ time, elevation }) => [time, elevation])
    ).toEqual([
      ["2026-02-28T23:59:59.500Z", -22.4],
      ["2026-03-01T00:00:00.500Z", 14.2],
      ["2026-03-01T00:00:02.625Z", 14.2],
    ])
    expect(result.diagnostics).toEqual([
      { kind: "checksum", line: 4, seconds: undefined },
    ])
  })

  it("leaves dates unset rather than guessing and rejects bad positions or calendar fields", () => {
    const result = convertNmea(
      [
        gga("100000"),
        gga("100001").replace("3341.1600", "3360.1600"),
        rmc("100002", "290225"),
        gga("100100"),
      ].join("\n"),
      30
    )
    expect(result.hasDates).toBe(false)
    expect(result.segments.map((segment) => segment[0]?.time)).toEqual([
      undefined,
      undefined,
    ])
    expect(result.diagnostics.map(({ kind, line }) => [kind, line])).toEqual([
      ["malformed", 2],
      ["malformed", 3],
      ["gap", 4],
    ])
  })
})
