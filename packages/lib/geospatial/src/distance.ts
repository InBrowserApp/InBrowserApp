export function greatCircleDistance(
  first: { lat: number; lon: number },
  second: { lat: number; lon: number }
) {
  const radians = Math.PI / 180
  const sinLat = Math.sin(((second.lat - first.lat) * radians) / 2)
  const sinLon = Math.sin(((second.lon - first.lon) * radians) / 2)
  const h =
    sinLat ** 2 +
    sinLon ** 2 * Math.cos(first.lat * radians) * Math.cos(second.lat * radians)
  return 2 * 6371008.8 * Math.asin(Math.sqrt(Math.min(1, h)))
}
