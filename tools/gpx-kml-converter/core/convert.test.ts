// @vitest-environment jsdom

import { expect, it } from "vitest"
import { convert } from "./convert"
import { readGpx } from "./gpx"

const gpx = (body: string) =>
  `<gpx xmlns="http://www.topografix.com/GPX/1/1">${body}</gpx>`
const kml = (body: string) =>
  `<kml xmlns="http://www.opengis.net/kml/2.2" xmlns:gx="http://www.google.com/kml/ext/2.2">${body}</kml>`
const point = (kind: "trkpt" | "rtept" | "wpt", lon: number, contents = "") =>
  `<${kind} lat="35" lon="${lon}">${contents}</${kind}>`
const when = (minute: string) => `<time>2026-01-01T10:${minute}:00Z</time>`
const segment = (...points: string[]) => `<trkseg>${points.join("")}</trkseg>`

it("round-trips waypoints and planned routes with names, coordinates, and supported elevations", () => {
  const input = gpx(
    point(
      "wpt",
      180,
      `<ele>0</ele>${when("11")}<name>港 &amp; &lt;湾&gt;</name>`
    ) +
      "<rte><name>Route side</name>" +
      point("rtept", 140) +
      point("rtept", 141, "<ele>10</ele>") +
      "</rte>" +
      "<rte/>" +
      "<trk><trkseg/></trk>"
  )
  const earth = convert(input, false)
  expect(earth).toContain("<name>港 &amp; &lt;湾&gt;</name>")
  expect(earth).toContain('<Data name="gpxType"><value>route</value></Data>')
  expect(earth).toContain("<LineString>")
  const result = readGpx(convert(earth, true))
  expect(result.map(({ kind }) => kind)).toEqual(["waypoint", "route"])
  expect(result[0]?.segments[0]?.[0]).toMatchObject({
    lon: -180,
    lat: 35,
    elevation: 0,
    time: "2026-01-01T10:11:00Z",
  })
  expect(result[0]?.name).toBe("港 & <湾>")
  expect(
    result[1]?.segments[0]?.map(({ lon, elevation }) => [lon, elevation])
  ).toEqual([
    [140, undefined],
    [141, 10],
  ])
})

it("keeps timed segments separate and preserves singleton and mixed ordinary segments", () => {
  const realTrack =
    "<trk><name>Timed</name>" +
    segment(
      point("trkpt", 138, "<ele>5</ele>" + when("00")),
      point("trkpt", 139, "<ele>6</ele>" + when("01"))
    ) +
    segment(
      point("trkpt", 140, "<ele>7</ele>" + when("10")),
      point("trkpt", 141, "<ele>8</ele>" + when("11"))
    ) +
    "</trk>"
  const mixed =
    "<trk>" +
    segment(point("trkpt", 10), point("trkpt", 11)) +
    segment(point("trkpt", 12, "<ele>-2.5</ele>")) +
    "</trk>"
  const singleton =
    "<trk><name>Pause</name>" +
    segment(point("trkpt", 70, when("59"))) +
    "</trk>"
  const another =
    "<trk><name>Separate</name>" +
    segment(point("trkpt", 80, "<ele>10</ele>" + when("59"))) +
    "</trk>"
  const earth = convert(gpx(realTrack + mixed + singleton + another), false)
  expect(earth).toContain("<gx:MultiTrack>")
  expect(earth).toContain("<MultiGeometry>")
  const items = readGpx(convert(earth, true))
  expect(items.map(({ name }) => name)).toEqual([
    "Timed",
    "",
    "Pause",
    "Separate",
  ])
  expect(
    items[0]?.segments.map((line) => line.map(({ time }) => time))
  ).toEqual([
    ["2026-01-01T10:00:00Z", "2026-01-01T10:01:00Z"],
    ["2026-01-01T10:10:00Z", "2026-01-01T10:11:00Z"],
  ])
  expect(items[1]?.segments.map((line) => line.length)).toEqual([2, 1])
  expect(items[2]?.segments[0]?.[0]?.time).toBe("2026-01-01T10:59:00Z")
  expect(items[3]?.segments[0]?.[0]?.elevation).toBe(10)
})

it("opens namespace-prefixed KML and keeps track times aligned across missing positions", () => {
  const input = `<k:kml xmlns:k="http://www.opengis.net/kml/2.2" xmlns:geo="http://www.google.com/kml/ext/2.2">
    <k:Document>
      <k:Placemark><k:name>Timings</k:name>
        <geo:MultiTrack><geo:altitudeMode>relativeToSeaFloor</geo:altitudeMode>
          <geo:Track><k:when>2026-02-01T10:00:00Z</k:when><k:when>2026-02-01T10:01:00Z</k:when><k:when>2026-02-01T10:02:00Z</k:when>
            <geo:coord>111 30 70</geo:coord><geo:coord/><geo:coord>112 31 90</geo:coord>
          </geo:Track>
          <geo:Track><geo:coord /></geo:Track>
        </geo:MultiTrack>
      </k:Placemark>
      <k:Placemark><k:Point><k:coordinates>51,11</k:coordinates></k:Point></k:Placemark>
    </k:Document>
  </k:kml>`
  const [wpt, track] = readGpx(convert(input, true))
  expect(wpt?.segments[0]?.[0]).toMatchObject({ lat: 11, lon: 51 })
  expect(
    track?.segments[0]?.map(({ lon, time, elevation }) => [
      lon,
      time,
      elevation,
    ])
  ).toEqual([
    [111, "2026-02-01T10:00:00Z", undefined],
    [112, "2026-02-01T10:02:00Z", undefined],
  ])
})

it("imports classic points and paths, omitting explicitly relative elevations", () => {
  const input = kml(`<Placemark>
    <name>Mixed</name>
    <ExtendedData><Data name="other"><value>unused</value></Data></ExtendedData>
    <TimeStamp><when>2026</when></TimeStamp>
    <MultiGeometry>
      <Point><altitudeMode>clampToGround</altitudeMode><coordinates>0,0,1</coordinates></Point>
      <Point><gx:altitudeMode>clampToSeaFloor</gx:altitudeMode><coordinates>1,1,2</coordinates></Point>
      <Point><coordinates /></Point>
      <LineString><altitudeMode>relativeToGround</altitudeMode><coordinates>2,2,3 3,3,4</coordinates></LineString>
      <Polygon><outerBoundaryIs><LinearRing><coordinates>1,1 2,1 2,2 1,1</coordinates></LinearRing></outerBoundaryIs></Polygon>
    </MultiGeometry>
  </Placemark>`)
  const items = readGpx(convert(input, true))
  expect(items.map(({ kind }) => kind)).toEqual([
    "waypoint",
    "waypoint",
    "track",
  ])
  expect(items[0]?.segments[0]?.[0]?.time).toBeUndefined()
  expect(
    items[2]?.segments[0]?.every((item) => item.elevation === undefined)
  ).toBe(true)
})

it.each(["1", "1,2,3,4", "NaN,1", "181,1", "1,-91"])(
  "rejects invalid KML coordinates %s",
  (coordinate) => {
    expect(() =>
      convert(
        kml(
          `<Placemark><Point><coordinates>${coordinate}</coordinates></Point></Placemark>`
        ),
        true
      )
    ).toThrow("Invalid KML coordinates")
  }
)

it("rejects malformed, misplaced, and unsupported-only inputs", () => {
  expect(() => convert("<kml>", true)).toThrow("Invalid XML")
  expect(() =>
    convert(
      kml(
        "<Placemark><Point><coordinates>1,2 3,4</coordinates></Point></Placemark>"
      ),
      true
    )
  ).toThrow("Invalid KML point")
  expect(() => convert(kml("<Placemark><Polygon/></Placemark>"), true)).toThrow(
    "No points or paths"
  )
  expect(() => convert(gpx("<trk/>"), false)).toThrow("No points or paths")
  expect(() => convert(gpx('<wpt lat="91" lon="12"/>'), false)).toThrow(
    "Invalid GPX coordinates"
  )
})

it("keeps complete times for tracks and routes with no elevation and preserves decimal coordinates", () => {
  const track =
    "<trk>" +
    segment(
      point("trkpt", 0.00000001, when("11")),
      point("trkpt", 0.00000002, when("12"))
    ) +
    "</trk>"
  const route =
    "<rte>" +
    point("rtept", 40, when("21")) +
    point("rtept", 41, when("22")) +
    "</rte>"
  const mixed =
    "<trk><name>Mixed heights</name>" +
    segment(
      point("trkpt", 12, "<ele>23</ele>" + when("31")),
      point("trkpt", 13, when("32"))
    ) +
    "</trk>"
  const earth = convert(gpx(track + route + mixed), false)
  expect(earth).toContain("<altitudeMode>clampToGround</altitudeMode>")
  expect(earth).toContain("<gx:coord>0.00000001 35 0</gx:coord>")
  expect(earth).not.toContain("1e-8")
  expect(earth).toContain("<LineString><altitudeMode>absolute</altitudeMode>")
  const [planned, recorded, mixedHeights] = readGpx(convert(earth, true))
  expect(planned?.kind).toBe("route")
  expect(planned?.segments[0]?.[1]?.time).toBe("2026-01-01T10:22:00Z")
  expect(
    recorded?.segments[0]?.map(({ time, elevation }) => [time, elevation])
  ).toEqual([
    ["2026-01-01T10:11:00Z", undefined],
    ["2026-01-01T10:12:00Z", undefined],
  ])
  expect(mixedHeights?.segments[0]?.map(({ elevation }) => elevation)).toEqual([
    23,
    undefined,
  ])
})

it("reads native KML 2.3 tracks, default altitude, and sets discrete routes", () => {
  const input = kml(`<Placemark xmlns:custom="urn:other">
    <ExtendedData><Data name="gpxType"><value>route</value></Data></ExtendedData>
    <MultiTrack><altitudeMode>absolute</altitudeMode>
      <Track><when>2026-02-01T10:05:00Z</when><coord>1 20 15</coord></Track>
      <Track><when>2026-02-01T10:08:00Z</when><coord>4 20 16</coord></Track>
    </MultiTrack>
    <gx:Model/><custom:Track><custom:coord>9 9 9</custom:coord></custom:Track>
  </Placemark><Placemark><Point><coordinates>0,0,0</coordinates></Point></Placemark>`)
  const items = readGpx(convert(input, true))
  expect(items.map(({ kind }) => kind)).toEqual(["waypoint", "route", "route"])
  expect(items[0]?.segments[0]?.[0]?.elevation).toBeUndefined()
  expect(items[1]?.segments[0]?.[0]).toMatchObject({
    elevation: 15,
    time: "2026-02-01T10:05:00Z",
  })
  expect(items[2]?.segments[0]?.[0]?.elevation).toBe(16)
})
