import { describe, expect, test } from "vitest"
import { firstDeparture, parseFeed, tripTimes, type FeedFiles } from "./feed"
import { listTrips, mapTrip } from "./selection"
import { sample } from "../sample"

function read(files: FeedFiles) {
  const result = parseFeed(files)
  if ("feed" in result) return result.feed
  throw new Error(result.error)
}

describe("GTFS schedule inspection", () => {
  test("reports missing tables and empty route files", () => {
    expect(parseFeed({ "stops.txt": "" })).toEqual({
      error: "missingFiles",
      files: ["routes.txt", "trips.txt", "stop_times.txt"],
    })
    expect(
      parseFeed({ ...sample, "routes.txt": "route_id,route_short_name\n,1" })
    ).toEqual({ error: "emptyFeed" })
  })

  test("keeps names, route colors, stop order, and supplied trip shapes", () => {
    const feed = read(sample)
    const trips = listTrips(feed, "R1", "")
    expect(feed.routes[0]).toMatchObject({ id: "R1", color: "#087F8C" })
    expect(firstDeparture(feed, trips[1]!)).toBe("08:30:00")
    expect(tripTimes(feed, trips[1]!).map(({ id }) => id)).toEqual([
      "S4",
      "S3",
      "S2",
      "S1",
    ])
    const { features, hasShape, hasLine } = mapTrip(feed, trips[1]!)
    expect({ hasShape, hasLine }).toEqual({ hasShape: true, hasLine: true })
    expect(features.at(-1)?.geometry).toMatchObject({
      type: "LineString",
      coordinates: feed.shapes.get("south"),
    })
  })

  test("filters by weekly calendar and applies both kinds of date exception", () => {
    const feed = read({
      ...sample,
      "calendar_dates.txt": `service_id,date,exception_type
weekday,20261205,1
daily,20261205,2
weekday,20261207,9
,20261207,1
weekday,,1`,
    })
    expect(listTrips(feed, "R2", "2026-12-05")).toHaveLength(2)
    expect(listTrips(feed, "R1", "2026-12-05")).toHaveLength(0)
    expect(listTrips(feed, "R2", "2026-12-06")).toHaveLength(0)
    expect(listTrips(feed, "R2", "2026-12-07")).toHaveLength(2)
    expect(listTrips(feed, "R1", "2019-12-31")).toHaveLength(0)
    expect(listTrips(feed, "R1", "2100-01-01")).toHaveLength(0)
    expect(listTrips(feed, "unknown", "")).toEqual([])
  })

  test("supports date-only service, after-midnight times and stop-to-stop fallback", () => {
    const feed = read({
      ...sample,
      "calendar.txt": undefined,
      "calendar_dates.txt": "service_id,date,exception_type\ndaily,20261205,1",
      "frequencies.txt": "trip_id,headway_secs\nR3-2500,600\n,1200",
    })
    const [trip] = listTrips(feed, "R3", "2026-12-05")
    expect(firstDeparture(feed, trip!)).toBe("25:00:00")
    expect(feed.frequencies.has(trip!.id)).toBe(true)
    expect(listTrips(feed, "R3", "2026-12-06")).toEqual([])
    const { features, hasShape, hasLine } = mapTrip(feed, trip!)
    expect({ hasShape, hasLine }).toEqual({ hasShape: false, hasLine: true })
    expect(features.at(-1)?.geometry).toEqual({
      type: "LineString",
      coordinates: [
        [-122.3377, 47.6019],
        [-122.3419, 47.6093],
        [-122.3372, 47.6115],
        [-122.3377, 47.6019],
      ],
    })
  })

  test("accepts incomplete export rows without inventing stops, paths or times", () => {
    const feed = read({
      "routes.txt":
        "\uFEFF route_id ,route_short_name,route_color\nR,007,wrong\nR,8,FFFFFF\n,9,FFFFFF",
      "trips.txt": `route_id,trip_id,shape_id
R,T,broken
R,T,ignored
R,empty
R,second
R,
X,lost`,
      "stops.txt": `stop_id,stop_name,stop_lat,stop_lon
S1,"Central, east",0,0
S2,,90,181
S3,Outside,-91,120
S4,No longitude,12,
S5,No latitude,,12
,Ignored,0,0`,
      "stop_times.txt": `trip_id,stop_id,location_group_id,location_id,stop_sequence,arrival_time,departure_time
T,,,,41,,
T,,,flex,40,,
T,,group,ignored,30,,
T,S0,,,11,,
T,S1,,,2,7:05:00,
second,S1,,,1,06:01:00,06:02:00
,S1,,,2,,`,
      "shapes.txt": `shape_id,shape_pt_lat,shape_pt_lon,shape_pt_sequence
broken,0,0,1
broken,0,999,2
,0,0,2`,
      "calendar.txt":
        "service_id,start_date,end_date\nS,,20261231\n,20261201,20261231\nT,20261201,",
    })
    expect(feed.routes).toEqual([
      { id: "R", shortName: "007", longName: "", color: "" },
    ])
    expect(feed.stops.get("S1")?.name).toBe("Central, east")
    expect(feed.stops.get("S2")).toEqual({ name: "S2", position: undefined })
    for (const id of ["S3", "S4", "S5"])
      expect(feed.stops.get(id)?.position).toBeUndefined()
    const [second, trip, empty] = listTrips(feed, "R", "")
    expect([second!.id, trip!.id, empty!.id]).toEqual(["second", "T", "empty"])
    expect(firstDeparture(feed, trip!)).toBe("7:05:00")
    expect(firstDeparture(feed, empty!)).toBeUndefined()
    expect(tripTimes(feed, trip!).map(({ id }) => id)).toEqual([
      "S1",
      "S0",
      "group",
      "flex",
      "",
    ])
    const { features, hasShape, hasLine } = mapTrip(feed, trip!)
    expect({ hasShape, hasLine }).toEqual({ hasShape: false, hasLine: false })
    expect(features.map(({ geometry }) => geometry?.type ?? null)).toEqual([
      "Point",
      null,
      null,
      null,
      null,
    ])
  })

  test("accepts absent optional columns", () => {
    const feed = read({
      "routes.txt": "route_id\nR",
      "trips.txt": "route_id,trip_id\nR,T",
      "stops.txt": "stop_id\nS",
      "stop_times.txt": "trip_id,stop_id\nT,S",
    })
    const [trip] = listTrips(feed, "R", "")
    expect(trip).toEqual({ id: "T", serviceId: "", headsign: "", shapeId: "" })
    expect(tripTimes(feed, trip!)).toEqual([
      { id: "S", sequence: "", arrival: "", departure: "" },
    ])
    expect(firstDeparture(feed, trip!)).toBe("")
    expect(mapTrip(feed, trip!).features[0]?.geometry).toBeNull()
  })
})
