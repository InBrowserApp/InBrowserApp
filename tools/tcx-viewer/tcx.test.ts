// @vitest-environment jsdom

import { describe, expect, it } from "vitest"
import { example } from "./example"
import { exportGpx, mapFeatures, readTcx } from "./tcx"

function document(body: string) {
  return `<TrainingCenterDatabase>${body}</TrainingCenterDatabase>`
}

function point(lat: number, lon: number, time = "2024-05-15T01:00:00-07:00") {
  return `<Trackpoint><Time>${time}</Time><Position><LatitudeDegrees>${lat}</LatitudeDegrees><LongitudeDegrees>${lon}</LongitudeDegrees></Position><AltitudeMeters>-3.25</AltitudeMeters></Trackpoint>`
}

describe("TCX activity and course", () => {
  it("preserves both laps and reads the summary from the example", () => {
    const result = readTcx(example)
    expect(result).toMatchObject({
      gpsPoints: 9,
      distance: 4200,
      duration: 840,
      heartRate: 134,
    })
    expect(result.segments.map((segment) => segment.length)).toEqual([5, 4])
    expect(
      mapFeatures(result.segments).map(({ geometry }) => geometry.type)
    ).toEqual(["LineString", "LineString"])

    const gpx = new DOMParser().parseFromString(
      exportGpx(result.tracks, "Harbor ride"),
      "application/xml"
    )
    expect(gpx.documentElement.namespaceURI).toBe(
      "http://www.topografix.com/GPX/1/1"
    )
    expect(gpx.querySelectorAll("trk")).toHaveLength(1)
    expect(gpx.querySelectorAll("trkseg")).toHaveLength(2)
    expect(gpx.querySelectorAll("trkpt")).toHaveLength(9)
    expect(gpx.querySelector("trkpt ele")?.textContent).toBe("5")
    expect(gpx.querySelector("trkpt time")?.textContent).toBe(
      "2024-05-15T09:00:00Z"
    )
  })

  it("keeps separate courses and GPS gaps, with valid near-dateline longitude and timestamps", () => {
    const result = readTcx(
      document(`<Courses>
      <Course><Name>Ride &amp; climb</Name><Track>${point(0, 179.9999999999)}
        <Trackpoint><Time>2024-05-15T00:00:00Z</Time></Trackpoint>
        ${point(91, 50)}${point(0, 0, "invalid")}
      </Track></Course>
      <Course><Track>${point(2, 3, "2024-05-15T24:00:00Z")}${point(3, 4)}</Track></Course>
    </Courses>`)
    )
    expect(result.segments.map((segment) => segment.length)).toEqual([1, 1, 2])
    expect(mapFeatures(result.segments)[0]?.geometry.type).toBe("Point")
    const xml = exportGpx(result.tracks, "filename")
    expect(xml).toContain("<name>Ride &amp; climb</name>")
    expect(xml).toContain("<name>filename</name>")
    expect(xml).toContain('lon="179.9999999999"')
    expect(xml).toContain("<time>2024-05-15T01:00:00-07:00</time>")
    expect(xml).toContain("<time>2024-05-15T24:00:00Z</time>")
    expect(xml).not.toContain("<time>invalid</time>")
  })

  it("reads namespaced multisport activities and transition tracks in order", () => {
    const source = `<Activities><MultiSportSession>
      <FirstSport><Activity><Id>First</Id><Lap><Track>${point(0, 1)}</Track></Lap></Activity></FirstSport>
      <NextSport><Transition><TotalTimeSeconds>15</TotalTimeSeconds><Track>${point(2, 2)}</Track></Transition>
        <Activity><Id>Second</Id><Lap><Track>${point(3, 4)}</Track></Lap></Activity>
      </NextSport>
    </MultiSportSession></Activities>`
    const prefixed = source.replace(/<(\/?)([A-Za-z]+)(?=>)/g, "<$1tc:$2")
    const result = readTcx(
      `<tc:TrainingCenterDatabase xmlns:tc="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2">${prefixed}</tc:TrainingCenterDatabase>`
    )
    expect(result.tracks.map(({ name }) => name)).toEqual([
      "First",
      undefined,
      "Second",
    ])
    expect(result.gpsPoints).toBe(3)
    expect(result.duration).toBe(15)
  })

  it("opens TCX v1 history and courses and falls back to heart-rate samples", () => {
    const source = document(`<History><Running><Folder><Run><Lap><Track>
      <Trackpoint><HeartRateBpm>120</HeartRateBpm></Trackpoint>
      <Trackpoint><HeartRateBpm>140</HeartRateBpm></Trackpoint>
    </Track></Lap></Run></Folder></Running></History>
    <Courses><CourseFolder><Folder><Course><Name>Old course</Name>
      <Track>${point(1, 2)}</Track>
    </Course></Folder></CourseFolder></Courses>`).replace(
      "<TrainingCenterDatabase>",
      '<TrainingCenterDatabase xmlns="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v1">'
    )
    const result = readTcx(source)
    expect(result.tracks.map(({ name }) => name)).toEqual([
      undefined,
      "Old course",
    ])
    expect(result.gpsPoints).toBe(1)
    expect(result.heartRate).toBe(130)
  })

  it("keeps indoor summaries and rejects malformed or unrelated documents", () => {
    const indoor = readTcx(
      document(`<Activities><Activity><Lap>
      <TotalTimeSeconds>300</TotalTimeSeconds><DistanceMeters>0</DistanceMeters>
      <AverageHeartRateBpm><Value>122</Value></AverageHeartRateBpm>
    </Lap></Activity></Activities>`)
    )
    expect(indoor).toMatchObject({
      gpsPoints: 0,
      distance: 0,
      duration: 300,
      heartRate: 122,
    })
    expect(() => readTcx("<gpx />")).toThrow("Invalid XML")
    expect(() => readTcx("<TrainingCenterDatabase>")).toThrow("Invalid XML")
    expect(() => readTcx(document("<Workouts/>"))).toThrow(
      "No TCX activities or courses"
    )
  })
})
