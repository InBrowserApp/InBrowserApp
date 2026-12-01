import type { Collection } from "./geometry"

export const example: Collection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      id: "park",
      properties: { name: "Harbor park" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [-122.452, 37.808],
            [-122.439, 37.81],
            [-122.431, 37.806],
            [-122.436, 37.798],
            [-122.449, 37.8],
            [-122.452, 37.808],
          ],
          [
            [-122.442, 37.804],
            [-122.442, 37.806],
            [-122.438, 37.806],
            [-122.438, 37.804],
            [-122.442, 37.804],
          ],
        ],
      },
    },
    {
      type: "Feature",
      id: "walk",
      properties: { name: "Harbor path" },
      geometry: {
        type: "LineString",
        coordinates: [
          [-122.456, 37.802],
          [-122.447, 37.803],
          [-122.441, 37.801],
          [-122.434, 37.803],
          [-122.428, 37.801],
        ],
      },
    },
  ],
}
