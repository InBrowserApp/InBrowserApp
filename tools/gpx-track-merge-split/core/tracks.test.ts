// @vitest-environment jsdom

import { expect, test } from "vitest"
import { gpxChildren as children } from "@workspace/geospatial/gpx"
import { parseXml } from "@workspace/geospatial/xml"
import {
  mapFeatures,
  mergeGpx,
  nearestCut,
  readSource,
  splitGpx,
} from "./tracks"

const ns = "http://www.topografix.com/GPX/1/1"
const a = `<gpx xmlns="${ns}" xmlns:sensor="urn:example:root" version="1.1" creator="Recorder">
<metadata><name>source file metadata</name></metadata>
<wpt lat="10" lon="20"><name>Meeting point</name></wpt>
<rte><name>Route A</name><rtept lat="10" lon="20"/></rte>
<trk xmlns:sensor="urn:example:track"><name>First track</name><cmt>Notes</cmt>
<trkseg>
<trkpt lat="0" lon="179"><ele>20</ele><time>2025-01-01T10:00:00Z</time></trkpt>
<trkpt lat="0" lon="-179"><ele>21</ele><time>2025-01-01T10:05:00Z</time><extensions><sensor:beats>100</sensor:beats></extensions></trkpt>
<trkpt lat="0" lon="-178"><ele>22</ele><time>2025-01-01T10:10:00Z</time></trkpt>
<extensions><sensor:remark>segment data</sensor:remark></extensions>
</trkseg>
<trkseg/>
<trkseg><trkpt lat="1" lon="-176"/><trkpt lat="1" lon="-175"/></trkseg>
</trk></gpx>`
const b = `<gpx xmlns="${ns}" xmlns:sensor="urn:example:second" version="1.1" creator="Recorder">
<wpt lat="11" lon="20"/><rte><rtept lat="11" lon="20"/></rte>
<trk><trkseg><trkpt lat="2" lon="-174"><extensions><sensor:beats>90</sensor:beats></extensions></trkpt></trkseg></trk></gpx>`

const first = () => readSource(a, "one.gpx", 0)
const second = () => readSource(b, "two.gpx", 1)
const root = (text: string) => parseXml(text, "gpx").documentElement
const trackNodes = (text: string) => children(root(text), "trk")
const points = (track: Element) =>
  children(track, "trkseg").flatMap((segment) => children(segment, "trkpt"))

test("requires GPX 1.1 and at least one track with positions", () => {
  expect(() => readSource("<gpx/>", "wrong.gpx", 0)).toThrow("Expected GPX 1.1")
  expect(() =>
    readSource(`<gpx xmlns="${ns}" version="1.0"/>`, "old.gpx", 0)
  ).toThrow("Expected GPX 1.1")
  expect(() =>
    readSource(
      `<gpx xmlns="${ns}" version="1.1"><trk><trkseg/></trk></gpx>`,
      "empty.gpx",
      0
    )
  ).toThrow("No recorded tracks")
})

test("merges tracks in requested source order and keeps routes, waypoints and extension scopes", () => {
  const merged = root(mergeGpx([second(), first()]))
  expect(merged.getAttribute("version")).toBe("1.1")
  expect(merged.getAttribute("creator")).toBe("InBrowser.App")
  expect(Array.from(merged.children).map((child) => child.localName)).toEqual([
    "wpt",
    "wpt",
    "rte",
    "rte",
    "trk",
    "trk",
  ])
  expect(children(merged, "wpt")[0]?.getAttribute("lat")).toBe("11")
  const tracks = children(merged, "trk")
  expect(
    tracks[0]?.getElementsByTagNameNS("urn:example:second", "beats")[0]
      ?.textContent
  ).toBe("90")
  expect(children(tracks[1]!, "name")[0]?.textContent).toBe("First track")
  expect(
    tracks[1]?.getElementsByTagNameNS("urn:example:track", "beats")[0]
      ?.textContent
  ).toBe("100")
  expect(children(tracks[1]!, "trkseg")).toHaveLength(3)
})

test("combines non-empty segments into one track without bridging the gaps", () => {
  const result = trackNodes(
    mergeGpx([first(), second()], "Combined & recorded")
  )
  expect(result).toHaveLength(1)
  const merged = result[0]!
  expect(children(merged, "name")[0]?.textContent).toBe("Combined & recorded")
  expect(
    children(merged, "trkseg").map(
      (segment) => children(segment, "trkpt").length
    )
  ).toEqual([3, 2, 1])
  expect(
    merged.getElementsByTagNameNS("urn:example:track", "beats")
  ).toHaveLength(1)
  expect(
    merged.getElementsByTagNameNS("urn:example:second", "beats")
  ).toHaveLength(1)
})

test.each([
  ['xmlns="urn:example:types"', "", "urn:example:types"],
  [`xmlns="${ns}"`, 'xmlns="urn:example:types"', "urn:example:types"],
  ["", "", null],
])(
  "keeps the default namespace for extension values (%s %s)",
  (rootBinding, segmentBinding, namespace) => {
    const source = readSource(
      `<g:gpx xmlns:g="${ns}" ${rootBinding} xmlns:sensor="urn:example:sensor" version="1.1" creator="Recorder">
        <g:trk><g:trkseg ${segmentBinding}><g:trkpt lat="5" lon="4">
          <g:extensions><sensor:reading type="HeartRate">100</sensor:reading></g:extensions>
        </g:trkpt></g:trkseg></g:trk></g:gpx>`,
      "prefixed.gpx",
      0
    )
    const outputs = [
      mergeGpx([source]),
      mergeGpx([source], "Combined"),
      ...splitGpx(source.tracks[0]!),
    ]
    for (const output of outputs) {
      const element = root(output).getElementsByTagNameNS(
        "urn:example:sensor",
        "reading"
      )[0]!
      expect(element.getAttribute("type")).toBe("HeartRate")
      expect(element.lookupNamespaceURI(null)).toBe(namespace)
    }
  }
)

test("keeps namespaces, text and attribute references inside nested device extensions", () => {
  const source = readSource(
    `<gpx xmlns="${ns}" xmlns:v="urn:example:vendor" version="1.1" creator="Recorder">
      <trk><trkseg><trkpt lat="5" lon="4"><extensions>
        <v:outer xmlns="urn:example:vendor">
          <v:inner xmlns="urn:example:types" type="Value" notes="A&#9;B&#10;C&#13;D &amp; &quot;">a&#13;<![CDATA[<b>]]></v:inner>
        </v:outer>
      </extensions></trkpt></trkseg></trk>
    </gpx>`,
    "nested-extension.gpx",
    0
  )
  const outputs = [
    mergeGpx([source]),
    mergeGpx([source], "Combined"),
    ...splitGpx(source.tracks[0]!),
  ]
  for (const output of outputs) {
    const element = root(output).getElementsByTagNameNS(
      "urn:example:vendor",
      "inner"
    )[0]!
    expect(element.lookupNamespaceURI(null)).toBe("urn:example:types")
    expect(element.getAttribute("notes")).toBe('A\tB\nC\rD & "')
    expect(element.textContent).toBe("a\r<b>")
  }
})

test("snaps a distance cut to an interior point and preserves it with its data in both parts", () => {
  const track = first().tracks[0]!
  expect(track.distance).toBeLessThan(450_000)
  expect(nearestCut(track, 0)).toBeUndefined()
  expect(nearestCut(track, track.distance)).toBeUndefined()
  const cut = nearestCut(track, 220_000)!
  expect(cut.index).toBe(1)
  const [left, right] = splitGpx(track, cut).map((text) => trackNodes(text)[0]!)
  expect(points(left!)).toHaveLength(2)
  expect(points(right!)).toHaveLength(4)
  const splitPoints = [points(left!).at(-1)!, points(right!)[0]!]
  for (const point of splitPoints) {
    expect(children(point, "time")[0]?.textContent).toBe("2025-01-01T10:05:00Z")
    expect(children(point, "ele")[0]?.textContent).toBe("21")
    expect(
      point.getElementsByTagNameNS("urn:example:track", "beats")[0]?.textContent
    ).toBe("100")
  }
  expect(
    right?.getElementsByTagNameNS("urn:example:track", "remark")[0]?.textContent
  ).toBe("segment data")
})

test("can split at an existing recording break or save each recorded segment", () => {
  const track = first().tracks[0]!
  const cut = nearestCut(track, track.segments[0]!.points.at(-1)!.distance)!
  expect(cut.index).toBe(2)
  expect(
    splitGpx(track, cut).map((text) => points(trackNodes(text)[0]!).length)
  ).toEqual([3, 2])
  expect(
    splitGpx(track).map((text) => points(trackNodes(text)[0]!).length)
  ).toEqual([3, 2])
  const start = track.segments[1]!.points[0]!
  expect(
    splitGpx(track, { segment: 1, index: 0, point: start }).map(
      (text) => points(trackNodes(text)[0]!).length
    )
  ).toEqual([3, 2])
})

test("does not use repeated start or end samples as interior distance cuts", () => {
  const source = readSource(
    `<gpx xmlns="${ns}" version="1.1" creator="Recorder"><trk><trkseg>
      <trkpt lat="0" lon="0"/><trkpt lat="0" lon="0"/>
      <trkpt lat="0" lon="1"/><trkpt lat="0" lon="1"/>
    </trkseg></trk></gpx>`,
    "repeated-endpoints.gpx",
    0
  )
  const track = source.tracks[0]!
  expect(nearestCut(track, track.distance / 2)).toBeUndefined()
})

test("previews contiguous lines across the antimeridian and retains singleton positions", () => {
  const tracks = [first().tracks[0]!, second().tracks[0]!]
  const features = mapFeatures(tracks)
  expect(features[0]?.geometry).toEqual({
    type: "LineString",
    coordinates: [
      [179, 0],
      [181, 0],
      [182, 0],
    ],
  })
  expect(features[2]?.geometry).toEqual({
    type: "Point",
    coordinates: [186, 2],
  })
  expect(tracks[1]?.name).toBeUndefined()
  expect(nearestCut(tracks[1]!, 1)).toBeUndefined()
})
