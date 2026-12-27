import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["math"],
  icon: "box",
  relatedTools: [
    "cone-template-generator",
    "printable-protractor",
    "printable-circle-templates",
    "dynamic-geometry",
  ],
  tags: [
    "3D shape nets",
    "cube net",
    "tetrahedron",
    "octahedron",
    "square pyramid",
    "triangular prism",
    "polyhedra",
    "paper models",
    "glue tabs",
  ],
})
