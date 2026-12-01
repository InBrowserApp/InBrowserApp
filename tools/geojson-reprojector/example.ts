const collection = (geometry: object, properties: object) => ({
  type: "FeatureCollection",
  features: [{ type: "Feature", geometry, properties }],
})

export function exampleBatch() {
  return [
    new File(
      [
        JSON.stringify(
          collection(
            { type: "Point", coordinates: [2.2945, 48.8584, 33] },
            { name: "Eiffel Tower" }
          )
        ),
      ],
      "landmark.geojson",
      { type: "application/geo+json" }
    ),
    new File(
      [
        JSON.stringify(
          collection(
            {
              type: "LineString",
              coordinates: [
                [2.2901, 48.8596],
                [2.2958, 48.8608],
              ],
            },
            { name: "River section" }
          )
        ),
      ],
      "river.geojson",
      { type: "application/geo+json" }
    ),
  ]
}
