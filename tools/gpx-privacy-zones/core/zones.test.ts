// @vitest-environment jsdom
import { expect, it } from "vitest"
import { mapFeatures, readTracks, redact } from "./zones"
const line = (...values: number[]) => values.map((lon) => ({ lat: 0, lon }))

it("splits sparse crossings and repeated visits without joining existing breaks", () => {
  const path = [
    line(0, 0.01, 0.02, -0.02, -0.01, 0, 0.01, 0.02),
    line(0.03, 0.04, 0.05),
  ]
  expect(redact(path, 200)).toMatchObject({
    segments: [
      line(0.01, 0.02),
      line(-0.02, -0.01),
      line(0.01, 0.02),
      line(0.03, 0.04),
    ],
    hidden: 3,
    kept: 8,
  })
  expect(redact(path, 200, { lat: 0, lon: 0.01 }).segments).toEqual([
    line(-0.02, -0.01),
    line(0.03, 0.04),
  ])
})

it("drops empty segments, isolated survivors and source fields", () => {
  const [track] = readTracks(
    '<gpx><trk/><trk><trkseg/><trkseg><trkpt lat="0" lon="1"><ele>12</ele></trkpt><trkpt lat="0" lon="2"/><trkpt lat="0" lon="1"/></trkseg></trk></gpx>'
  )
  expect(track).toEqual([line(1, 2, 1)])
  expect(redact(track!, 100)).toEqual({
    centers: line(1),
    segments: [],
    kept: 0,
    hidden: 3,
  })
  expect(mapFeatures([], [], 100)).toEqual([])
  expect(redact([line(0, 1, 1, 0)], 100).hidden).toBe(4)
  expect(() =>
    readTracks(
      '<gpx><trk><trkseg><trkpt lat="95" lon="1"/></trkseg></trk></gpx>'
    )
  ).toThrow("Invalid GPX coordinates")
})

it("keeps a dateline crossing local on the preview", () => {
  const path = [line(179.98, 179.99, -179.99, -179.98)]
  const { segments, centers } = redact(path, 100)
  expect(segments).toEqual([line(179.99, -179.99)])
  const shapes = mapFeatures(path, centers, 100)
  expect(shapes[0]!.geometry).toEqual({
    type: "MultiLineString",
    coordinates: [
      [
        [179.98, 0],
        [179.99, 0],
        [180.01, 0],
        [180.02, 0],
      ],
    ],
  })
  expect(shapes).toHaveLength(3)
})
