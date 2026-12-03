import { firstDeparture, tripTimes, type Feed, type Trip } from "./feed"
import type { Feature } from "geojson"

function timeOrder(value = "") {
  const parts = /^(\d+):([0-5]\d):([0-5]\d)$/.exec(value)
  if (!parts) return Infinity
  return Number(parts[1]) * 3600 + Number(parts[2]) * 60 + Number(parts[3])
}

export function listTrips(feed: Feed, routeId: string, date: string) {
  const trips = feed.trips.get(routeId) ?? []
  const key = date.replaceAll("-", "")
  const weekday = new Date(date).getUTCDay()
  const exceptions = feed.exceptions.get(key)
  return trips
    .filter(({ serviceId }) => {
      if (!date) return true
      const exception = exceptions?.get(serviceId)
      if (exception !== undefined) return exception
      const calendar = feed.calendar.get(serviceId)
      return (
        calendar &&
        key >= calendar.start &&
        key <= calendar.end &&
        calendar.days[weekday]
      )
    })
    .map((trip) => ({ trip, order: timeOrder(firstDeparture(feed, trip)) }))
    .sort((a, b) => a.order - b.order)
    .map(({ trip }) => trip)
}

export function mapTrip(feed: Feed, trip: Trip) {
  const times = tripTimes(feed, trip)
  // Keep each row's feature index even when a stop has no usable coordinates.
  const features = times.map<Feature | Feature<null>>(({ id }) => {
    const position = feed.stops.get(id)?.position
    return {
      type: "Feature",
      properties: {},
      geometry: position ? { type: "Point", coordinates: position } : null,
    }
  })
  const shape = feed.shapes.get(trip.shapeId)
  const points =
    shape ??
    features.flatMap(({ geometry }) =>
      geometry?.type === "Point" ? [geometry.coordinates] : []
    )
  if (points.length > 1) {
    features.push({
      type: "Feature",
      geometry: { type: "LineString", coordinates: points },
      properties: {},
    })
  }
  return { features, hasShape: Boolean(shape), hasLine: points.length > 1 }
}
