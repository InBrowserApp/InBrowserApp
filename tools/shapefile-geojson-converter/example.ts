export const example = JSON.stringify({
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Harbor overlook" },
      geometry: { type: "Point", coordinates: [-122.4336, 37.807] },
    },
    {
      type: "Feature",
      properties: { name: "Bay trail" },
      geometry: {
        type: "LineString",
        coordinates: [
          [-122.4527, 37.8051],
          [-122.4554, 37.8097],
          [-122.4434, 37.8073],
          [-122.4336, 37.807],
        ],
      },
    },
  ],
})
