// @vitest-environment jsdom

import { readGpxFile } from "@workspace/geospatial/gpx"
import { readCsvRows } from "@workspace/record-csv"
import { describe, expect, it } from "vitest"
import { pointsToCsv, readPoints } from "./convert"
import { example } from "./example"

describe("GPX to CSV", () => {
  it("exports every point in source order with its route or track grouping", () => {
    const points = readPoints(example)
    expect(points.map(({ type }) => type)).toEqual([
      "waypoint",
      "routepoint",
      "routepoint",
      "trackpoint",
      "trackpoint",
      "trackpoint",
      "trackpoint",
    ])
    expect(points[0]).toMatchObject({
      name: "Viewpoint",
      elevation: 7,
      pointIndex: 1,
    })
    expect(points[1]).toMatchObject({
      route: 1,
      routeName: "Harbor route",
      pointIndex: 1,
    })
    expect(points[5]).toMatchObject({
      track: 1,
      trackName: "Morning walk",
      segment: 2,
      pointIndex: 1,
    })
    const [header, ...rows] = readCsvRows(pointsToCsv(points))
    expect(header).toEqual([
      "point_type",
      "latitude",
      "longitude",
      "elevation_m",
      "time",
      "point_name",
      "track",
      "track_name",
      "segment",
      "route",
      "route_name",
      "point_index",
    ])
    expect(rows).toHaveLength(7)
    expect(rows[5]).toEqual([
      "trackpoint",
      "37.801",
      "-122.451",
      "34",
      "2026-04-12T09:12:00Z",
      "",
      "1",
      "Morning walk",
      "2",
      "",
      "",
      "1",
    ])
  })

  it("keeps GPX 1.0 timestamps, quotes names, and escapes formula cells in UTF-16 input", async () => {
    const xml =
      '<g:gpx xmlns:g="http://www.topografix.com/GPX/1/0" version="1.0"><g:wpt lat="0" lon="-3"><g:time>2026-07-02T10:00:00+08:00</g:time><g:name>=書庫, "entry"</g:name></g:wpt></g:gpx>'
    const bytes = Uint8Array.from(Buffer.from("\uFEFF" + xml, "utf16le"))
    const file = new File([bytes], "survey.gpx")
    const parsed = readPoints(await readGpxFile(file))
    const [, row] = readCsvRows(pointsToCsv(parsed))
    expect(row?.slice(0, 6)).toEqual([
      "waypoint",
      "0",
      "-3",
      "",
      "2026-07-02T10:00:00+08:00",
      '\'=書庫, "entry"',
    ])
  })

  it("distinguishes a GPX with no points from malformed coordinates", () => {
    expect(readPoints('<gpx version="1.1"><trk><trkseg/></trk></gpx>')).toEqual(
      []
    )
    expect(() => readPoints('<gpx><wpt lat="91" lon="0"/></gpx>')).toThrow(
      "Invalid GPX coordinates"
    )
  })

  it("keeps tiny negative numbers numeric and protects formula-like labels", () => {
    const source =
      '<gpx><wpt lat="-0.00000001" lon="0"><ele>-0.00000002</ele><name>+1-2</name></wpt><wpt lat="0" lon="0"><name>＋1-2</name></wpt></gpx>'
    const [, first, second] = readCsvRows(pointsToCsv(readPoints(source)))
    expect(first?.slice(1, 6)).toEqual(["-1e-8", "0", "-2e-8", "", "'+1-2"])
    expect(second?.[5]).toBe("'＋1-2")
  })
})
