import Papa, { type ParseResult } from "papaparse"

export const requiredFiles = [
  "routes.txt",
  "stops.txt",
  "trips.txt",
  "stop_times.txt",
] as const
export const feedFiles = [
  ...requiredFiles,
  "shapes.txt",
  "calendar.txt",
  "calendar_dates.txt",
  "frequencies.txt",
] as const

export type FeedFiles = Partial<Record<(typeof feedFiles)[number], string>>
type Row = Record<string, string | undefined>
type Position = [longitude: number, latitude: number]

export type Route = {
  id: string
  shortName: string
  longName: string
  color: string
}

export type Trip = {
  id: string
  serviceId: string
  headsign: string
  shapeId: string
}

type Stop = { name: string; position?: Position }
export type StopTime = {
  id: string
  sequence: string
  arrival: string
  departure: string
}

const weekdays = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
]
type Calendar = { start: string; end: string; days: boolean[] }

export function tripTimes(feed: Feed, trip: Trip) {
  return feed.times.get(trip.id) ?? []
}

export function firstDeparture(feed: Feed, trip: Trip) {
  const first = tripTimes(feed, trip)[0]
  return first && (first.departure || first.arrival)
}

const csvOptions = {
  header: true,
  delimiter: ",",
  skipEmptyLines: "greedy",
  transformHeader: (value: string) => value.trim(),
} as const

function rows(text = "") {
  return Papa.parse<Row>(text, csvOptions).data
}

function readRows(text = "", addRow: (row: Row) => void) {
  // The string streamer also supports the chunk options used by file inputs.
  const options = {
    ...csvOptions,
    chunkSize: 512 * 1024,
    chunk: ({ data }: ParseResult<Row>) => data.forEach(addRow),
  }
  Papa.parse<Row>(text, options)
}

function coordinate(lon = "", lat = ""): Position | undefined {
  if (!lon.trim() || !lat.trim()) return undefined
  const position: Position = [Number(lon), Number(lat)]
  if (Math.abs(position[0]) <= 180 && Math.abs(position[1]) <= 90)
    return position
  return undefined
}

function group<T>(items: Iterable<T>, key: (item: T) => string | undefined) {
  const groups = new Map<string, T[]>()
  for (const item of items) {
    const id = key(item)
    if (!id) continue
    append(groups, id, item)
  }
  return groups
}

function append<T>(groups: Map<string, T[]>, id: string, item: T) {
  const values = groups.get(id)
  if (values) values.push(item)
  else groups.set(id, [item])
}

export type Feed = {
  routes: Route[]
  trips: Map<string, Trip[]>
  stops: Map<string, Stop>
  times: Map<string, StopTime[]>
  shapes: Map<string, Position[]>
  calendar: Map<string, Calendar>
  exceptions: Map<string, Map<string, boolean>>
  frequencies: Set<string>
}

export type FeedResult =
  | { feed: Feed }
  | { error: "missingFiles"; files: string[] }
  | { error: "emptyFeed" | "invalidZip" }

export function parseFeed(files: FeedFiles): FeedResult {
  const missing = requiredFiles.filter((name) => files[name] === undefined)
  if (missing.length) return { error: "missingFiles", files: missing }

  const routes = new Map<string, Route>()
  for (const row of rows(files["routes.txt"])) {
    const {
      route_id: id,
      route_short_name = "",
      route_long_name = "",
      route_color = "",
    } = row
    if (id && !routes.has(id)) {
      routes.set(id, {
        id,
        shortName: route_short_name,
        longName: route_long_name,
        color: /^[\da-f]{6}$/i.test(route_color) ? `#${route_color}` : "",
      })
    }
  }
  if (!routes.size) return { error: "emptyFeed" }

  const stops = new Map<string, Stop>()
  for (const row of rows(files["stops.txt"])) {
    if (row.stop_id) {
      stops.set(row.stop_id, {
        name: row.stop_name || row.stop_id,
        position: coordinate(row.stop_lon, row.stop_lat),
      })
    }
  }
  const trips = new Map<string, Trip[]>()
  for (const [routeId, records] of group(
    rows(files["trips.txt"]),
    (row) => row.route_id
  )) {
    if (!routes.has(routeId)) continue
    const unique = new Map<string, Trip>()
    for (const row of records) {
      if (!row.trip_id || unique.has(row.trip_id)) continue
      unique.set(row.trip_id, {
        id: row.trip_id,
        serviceId: row.service_id ?? "",
        headsign: row.trip_headsign ?? "",
        shapeId: row.shape_id ?? "",
      })
    }
    trips.set(routeId, [...unique.values()])
  }
  const times = new Map<string, StopTime[]>()
  readRows(files["stop_times.txt"], (row) => {
    if (!row.trip_id) return
    append(times, row.trip_id, {
      id: row.stop_id || row.location_group_id || row.location_id || "",
      sequence: row.stop_sequence ?? "",
      arrival: row.arrival_time ?? "",
      departure: row.departure_time ?? "",
    })
  })
  for (const records of times.values()) {
    records.sort((a, b) => Number(a.sequence) - Number(b.sequence))
  }

  const shapePoints = new Map<
    string,
    { position: Position; sequence: number }[]
  >()
  readRows(files["shapes.txt"], (row) => {
    if (!row.shape_id) return
    const position = coordinate(row.shape_pt_lon, row.shape_pt_lat)
    if (position) {
      append(shapePoints, row.shape_id, {
        position,
        sequence: Number(row.shape_pt_sequence),
      })
    }
  })
  const shapes = new Map<string, Position[]>()
  for (const [id, points] of shapePoints) {
    if (points.length > 1) {
      points.sort((a, b) => a.sequence - b.sequence)
      shapes.set(
        id,
        points.map(({ position }) => position)
      )
    }
  }
  const calendar = new Map<string, Calendar>()
  for (const row of rows(files["calendar.txt"])) {
    if (row.service_id && row.start_date && row.end_date) {
      calendar.set(row.service_id, {
        start: row.start_date,
        end: row.end_date,
        days: weekdays.map((day) => row[day] === "1"),
      })
    }
  }
  const exceptions = new Map<string, Map<string, boolean>>()
  for (const [date, records] of group(
    rows(files["calendar_dates.txt"]),
    (row) => row.date
  )) {
    const services = new Map<string, boolean>()
    for (const { service_id, exception_type } of records) {
      if (service_id && (exception_type === "1" || exception_type === "2")) {
        services.set(service_id, exception_type === "1")
      }
    }
    exceptions.set(date, services)
  }
  const frequencies = new Set<string>()
  for (const { trip_id } of rows(files["frequencies.txt"])) {
    if (trip_id) frequencies.add(trip_id)
  }

  return {
    feed: {
      routes: [...routes.values()],
      trips,
      stops,
      times,
      shapes,
      calendar,
      exceptions,
      frequencies,
    },
  }
}
