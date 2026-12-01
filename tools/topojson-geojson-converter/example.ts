export const exampleName = "bay-districts.topojson"

export const example = JSON.stringify({
  type: "Topology",
  transform: { scale: [0.001, 0.001], translate: [-122.45, 37.78] },
  objects: {
    districts: {
      type: "GeometryCollection",
      geometries: [
        {
          type: "Polygon",
          id: "west",
          arcs: [[0, 1]],
          properties: { name: "West district" },
        },
        {
          type: "Polygon",
          id: "east",
          arcs: [[2, -2]],
          properties: { name: "East district" },
        },
      ],
    },
    stations: {
      type: "GeometryCollection",
      geometries: [
        {
          type: "Point",
          coordinates: [10, 10],
          properties: { name: "West station" },
        },
        {
          type: "Point",
          coordinates: [31, 12],
          properties: { name: "East station" },
        },
      ],
    },
  },
  arcs: [
    [
      [20, 20],
      [-20, 0],
      [0, -20],
      [20, 0],
    ],
    [
      [20, 0],
      [0, 20],
    ],
    [
      [20, 0],
      [20, 0],
      [0, 20],
      [-20, 0],
    ],
  ],
})
