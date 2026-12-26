// @vitest-environment jsdom

import { readCsvRows } from "@workspace/record-csv"
import { describe, expect, it } from "vitest"
import { KmlLimitError, pointsToCsv, readPoints } from "./convert"
import { example } from "./example"

const place = (geometry: string) =>
  `<kml><Placemark>${geometry}</Placemark></kml>`
describe("KML to CSV", () => {
  it("keeps closing vertices, part numbers and track times in document order", () => {
    const rows = readPoints(example)
    expect(rows).toHaveLength(11)
    expect(rows[0]).toMatchObject({
      placemark: 1,
      name: "Pier",
      folder: "Waterfront",
      latitude: 37.8,
      longitude: -122.4,
      altitude: 12,
    })
    expect(rows[3]).toMatchObject({
      placemark: 2,
      part: 1,
      type: "line",
      vertex: 3,
    })
    expect(rows[8]).toEqual({ ...rows[4], type: "outer", ring: 0, vertex: 5 })
    expect(rows[10]).toMatchObject({
      type: "track",
      vertex: 2,
      altitude: 0,
      time: "2026-05-02T10:35:00Z",
    })
  })
  it("escapes spreadsheet labels and preserves numeric signs and empty cells", () => {
    const rows = readPoints(`<k:kml xmlns:k="http://www.opengis.net/kml/2.2">
    <k:Folder><k:name>＋1</k:name><k:Folder><k:name>A &amp; B</k:name>
    <k:Placemark><k:name><![CDATA[=書庫, "entry"]]></k:name>
    <k:Point><k:coordinates>-180,-1e-8</k:coordinates></k:Point>
    </k:Placemark></k:Folder></k:Folder></k:kml>`)
    expect(readCsvRows(pointsToCsv(rows))[1]).toEqual([
      `'=書庫, "entry"`,
      "-1e-8",
      "-180",
      "point",
      "",
      "1",
      "1",
      "",
      "1",
      "'＋1 / A & B",
      "",
    ])
  })
  it("treats standalone rings as closed paths without losing later parts", () => {
    const rows = readPoints(
      place(`<MultiGeometry>
      <LinearRing><coordinates>1,1 2,1 2,2 1,1</coordinates></LinearRing>
      <Point><coordinates>3,4</coordinates></Point></MultiGeometry>`)
    )
    expect(rows).toHaveLength(5)
    expect(rows[3]).toEqual({ ...rows[0], type: "line", vertex: 4 })
    expect(rows[4]).toMatchObject({ type: "point", part: 2, vertex: 1 })
  })
  it("separates nested geometry parts and holes", () => {
    const ring =
      "<innerBoundaryIs><LinearRing><coordinates>1,1 2,1 2,2 1,1</coordinates></LinearRing></innerBoundaryIs>"
    const rows = readPoints(
      place(`<MultiGeometry><Point><coordinates>0,0</coordinates></Point>
      <MultiGeometry><Polygon>${ring.replaceAll("inner", "outer")}${ring}${ring}</Polygon></MultiGeometry></MultiGeometry>`)
    )
    expect(rows[9]).toMatchObject({
      type: "inner",
      part: 2,
      ring: 2,
      vertex: 1,
    })
  })
  it("preserves sample positions across empty track coordinates", () => {
    const track = place(
      `<gx:MultiTrack xmlns:gx="http://www.google.com/kml/ext/2.2"><gx:Track><when>2025</when><when>2026</when><gx:coord/><gx:coord>1 2 -3</gx:coord></gx:Track></gx:MultiTrack>`
    )
    expect(readPoints(track)[0]).toMatchObject({
      time: "2026",
      vertex: 2,
      altitude: -3,
    })
    expect(() => readPoints(track.replace("<gx:coord/>", ""))).toThrow(
      "Invalid KML coordinates"
    )
  })
  it("ignores links and foreign markup", () => {
    expect(
      readPoints(
        place(
          '<NetworkLink/><Point xmlns="urn:test"><coordinates>0,0</coordinates></Point>'
        )
      )
    ).toEqual([])
    expect(() => readPoints('<kml xmlns="urn:test"/>')).toThrow(
      "Invalid KML coordinates"
    )
    expect(() => readPoints("<kml>")).toThrow("Invalid XML")
  })
  it.each(["181,0", "0,-91", "1,", "NaN,0", "1,0,2,3", "0x1,2", "1,2 3,4"])(
    "rejects invalid point %s",
    (value) => {
      expect(() =>
        readPoints(place(`<Point><coordinates>${value}</coordinates></Point>`))
      ).toThrow("Invalid KML coordinates")
    }
  )
  it("bounds the expanded table", () => {
    for (const [name, count] of [
      ["x".repeat(8001), 1000],
      ["", 100001],
    ] as const)
      expect(() =>
        readPoints(
          place(
            `<name>${name}</name><LineString><coordinates>${"1,2 ".repeat(count)}</coordinates></LineString>`
          )
        )
      ).toThrow(KmlLimitError)
  })
})
