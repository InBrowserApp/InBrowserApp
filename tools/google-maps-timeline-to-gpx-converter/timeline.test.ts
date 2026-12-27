import { expect, test } from "vitest"
import { convert } from "./core/timeline"

const all = { from: "", to: "" }
const startTime = "2024-03-01T00:55:00+0100"
const sample = {
  point: "geo:35.68,139.76",
  durationMinutesOffsetFromStartTime: "0",
}
const other = { point: "35.69°, 139.77°", time: "2024-03-01T00:05:00.000Z" }
test("keeps recorded path boundaries and converts both mobile formats to UTC", async () => {
  const path = {
    startTime,
    timelinePath: [
      sample,
      { ...sample, durationMinutesOffsetFromStartTime: 0.5 },
    ],
  }
  const input = [path, { visit: {} }, { timelinePath: [other] }]
  for (const data of [input, { semanticSegments: input }]) {
    const r = convert(data, all)
    if ("error" in r) throw new Error(r.error)
    expect(r.count).toBe(3)
    expect(r.segments).toBe(2)
    expect(r.first).toBe("2024-02-29T23:55:00.000Z")
    expect(r.last).toBe(other.time)
    expect(r.preview[1]).toEqual({
      lat: 35.68,
      lon: 139.76,
      time: "2024-02-29T23:55:30.000Z",
    })
    const xml = await r.gpx.text()
    expect(xml.match(/<trkseg>/g)).toHaveLength(2)
    expect(xml).toContain(
      '<trkpt lat="35.69" lon="139.77"><time>' + other.time + "</time></trkpt>"
    )
  }
})
test("limits preview and splits at invalid or excluded points", async () => {
  const range = { from: "2024-03-01", to: "2024-03-01" }
  const invalid = [
    null,
    {},
    { ...other, point: "oops" },
    { ...other, point: "91°, 0°" },
    { ...other, point: "0,181" },
    { ...other, time: "2024-02-30T12:00:00Z" },
    { ...other, time: "2024-01-01T12:00:00" },
    { ...sample, durationMinutesOffsetFromStartTime: -2 },
    { ...sample, durationMinutesOffsetFromStartTime: "" },
    { ...sample, durationMinutesOffsetFromStartTime: 1e15 },
    { ...sample, durationMinutesOffsetFromStartTime: 1e308 },
  ]
  const timelinePath = [
    other,
    sample,
    other,
    ...invalid,
    ...Array(6).fill({ ...other, point: "-90,180" }),
  ]
  const r = convert([{ startTime, timelinePath }], range)
  if ("error" in r) throw new Error(r.error)
  expect(r.count).toBe(8)
  expect(r.segments).toBe(3)
  expect(r.preview).toHaveLength(5)
  expect(r.preview[2]?.lon).toBe(-180)
  expect(r.skipped).toBe(invalid.length)
  expect(await r.gpx.text()).not.toContain("2024-02-29")
  expect(convert([{ startTime, timelinePath: [sample] }], range)).toEqual({
    error: "noMatch",
  })
  expect(
    convert([{ timelinePath: [other] }], { from: "", to: "2024-02-29" })
  ).toEqual({ error: "noMatch" })
})
test("does not manufacture paths from place visits or accept legacy structures", () => {
  for (const input of [null, { locations: [] }, [{ timelinePath: {} }]])
    expect(convert(input, all)).toEqual({ error: "invalid" })
  expect(
    convert([null, { visit: {} }, { timelinePath: [sample] }], all)
  ).toEqual({ error: "empty" })
})
