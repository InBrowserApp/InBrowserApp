const shared = Array.from({ length: 57 }, (_, index) => [
  -122.22 + Math.sin(index / 2.6) * 0.045 + Math.sin(index * 2) * 0.013,
  37.15 + index * 0.012,
])
const south = shared[0]![1]!
const north = shared.at(-1)![1]!
const west = [[-122.62, south], ...shared, [-122.62, north], [-122.62, south]]
const east = [
  [-121.82, north],
  ...shared.slice().reverse(),
  [-121.82, south],
  [-121.82, north],
]

export const example = JSON.stringify({
  type: "FeatureCollection",
  features: [west, east].map((ring, i) => ({
    type: "Feature",
    id: i + 1,
    properties: { district: i === 0 ? "West" : "East" },
    geometry: { type: "Polygon", coordinates: [ring] },
  })),
})
