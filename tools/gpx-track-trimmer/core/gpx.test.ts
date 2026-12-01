// @vitest-environment jsdom

import { describe, expect, it } from "vitest"
import { exportGpx, mapFeatures, readPaths, trimPath } from "./gpx"
import { example } from "../example"

const file = (body: string) =>
  `<gpx xmlns="http://www.topografix.com/GPX/1/0" xmlns:dev="urn:device">${body}</gpx>`
const trackPoint = (lon: number, extra = "") =>
  `<trkpt lat="0" lon="${lon}">${extra}</trkpt>`
const segment = (...points: string[]) => `<trkseg>${points.join("")}</trkseg>`
const track = (...segments: string[]) => `<trk>${segments.join("")}</trk>`

describe("GPX trimming", () => {
  it("measures along recorded segments and snaps both ends inward", () => {
    const [path] = readPaths(
      file(
        track(
          segment(trackPoint(0), trackPoint(0.001), trackPoint(0.002)),
          segment(trackPoint(1), trackPoint(1.001), trackPoint(1.002))
        )
      )
    )
    expect(path!.distance).toBeCloseTo(444.78, 1)
    const trim = trimPath(path!, 50, 50)
    expect(trim.distance).toBeCloseTo(222.39, 1)
    expect(trim.segments.map((line) => line.map(({ lon }) => lon))).toEqual([
      [0.001, 0.002],
      [1, 1.001],
    ])
    const features = mapFeatures(trim)
    expect(features.map(({ geometry }) => geometry.type)).toEqual([
      "LineString",
      "LineString",
      "Point",
      "Point",
    ])
    expect(features.at(-1)?.geometry).toEqual({
      type: "Point",
      coordinates: [1.001, 0],
    })
  })

  it("ignores stationary and isolated segments and reports an empty selection", () => {
    const [path] = readPaths(
      file(
        track(
          segment(trackPoint(2)),
          segment(trackPoint(3), trackPoint(3)),
          segment(trackPoint(4), trackPoint(4), trackPoint(5))
        )
      )
    )
    expect(path!.segments).toHaveLength(1)
    expect(path!.segments[0]).toMatchObject([
      { lon: 4 },
      { lon: 4 },
      { lon: 5 },
    ])
    const trim = trimPath(path!, 20, 0)
    expect(trim).toEqual({ distance: 0, segments: [], kind: "track" })
    expect(mapFeatures(trim)).toEqual([])
    expect(trimPath(path!, 1e6, 1e6).distance).toBe(0)
    expect(readPaths(file(track(segment(trackPoint(2)))))).toEqual([])
  })

  it("fits a dateline crossing while exporting legal WGS 84 longitudes", () => {
    const [path] = readPaths(
      file(
        track(
          segment(trackPoint(179.999), trackPoint(180), trackPoint(-179.999))
        )
      )
    )
    expect(path!.distance).toBeCloseTo(222.39, 1)
    const trim = trimPath(path!, 0, 0)
    expect(mapFeatures(trim)[0]?.geometry).toMatchObject({
      coordinates: [
        [179.999, 0],
        [180, 0],
        [180.001, 0],
      ],
    })
    expect(
      exportGpx(trim, { removeTime: false, removeElevation: false })
    ).toContain('lon="-180"')
  })

  it("exports only the selected track and removes location metadata and timestamps", () => {
    const data = file(
      '<metadata><desc>Private place</desc></metadata><wpt lat="12" lon="34"/>' +
        track(
          "<name>Home</name>",
          segment(
            trackPoint(
              0,
              "<ele>5</ele><time>2026-01-01T12:00:00Z</time><dev:coord>Private place</dev:coord>"
            ),
            trackPoint(0.001, "<time>injected value</time>"),
            trackPoint(0.002, "<time>2026-99-99T12:00:00Z</time>"),
            trackPoint(0.0021, "<time>2026-02-31T12:00:00Z</time>"),
            trackPoint(0.0022, "<time>2026-02-01T12:00:00+23:00</time>"),
            trackPoint(0.0023, "<time>0000-02-01T12:00:00Z</time>"),
            trackPoint(0.003, "<time>2026-01-01T12:06:00+01:00</time>")
          ),
          segment(trackPoint(4), trackPoint(5))
        ) +
        track(segment(trackPoint(6), trackPoint(7)))
    )
    const [path, other] = readPaths(data)
    expect(path?.name).toBe("Home")
    expect(other?.segments[0]?.[0]?.lon).toBe(6)
    const trim = trimPath(path!, 0, 0)
    const output = exportGpx(trim, {
      removeTime: true,
      removeElevation: false,
    })
    expect(output).toContain("<ele>5</ele>")
    expect(output).not.toMatch(
      /<time>|<name>|<metadata>|Private place|<wpt|lon="6"/
    )
    expect(readPaths(output)[0]?.segments).toHaveLength(2)
    const timed = exportGpx(trim, {
      removeTime: false,
      removeElevation: true,
    })
    expect(timed).toContain("<time>2026-01-01T12:00:00Z</time>")
    expect(timed).toContain("<time>2026-01-01T12:06:00+01:00</time>")
    expect(timed).not.toMatch(/<ele>|injected value|2026-99|02-31|23:00|0000-/)
  })

  it("keeps route geometry as a route and rejects invalid XML or coordinates", () => {
    const [path] = readPaths(
      file('<rte><rtept lat="1" lon="1"/><rtept lat="1.1" lon="1"/></rte>')
    )
    expect(path?.kind).toBe("route")
    const result = exportGpx(trimPath(path!, 0, 0), {
      removeTime: true,
      removeElevation: true,
    })
    expect(result).toContain('<rtept lat="1.1" lon="1">')
    expect(result).not.toContain("trkseg")
    expect(readPaths(result)[0]?.segments[0]).toHaveLength(2)
    expect(() => readPaths("<gpx><trk></gpx>")).toThrow("Invalid XML")
    expect(() => readPaths(file(track(segment(trackPoint(200)))))).toThrow(
      "Invalid GPX coordinates"
    )
    expect(readPaths('<gpx><wpt lat="1" lon="2"/></gpx>')).toEqual([])
  })

  it("ships an editable sample", () => {
    const [path] = readPaths(example)
    expect(path?.distance).toBeGreaterThan(1000)
    expect(trimPath(path!, 500, 500).distance).toBeGreaterThan(0)
  })
})
