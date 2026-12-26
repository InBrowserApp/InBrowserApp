import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["math"],
  icon: "drafting-compass",
  relatedTools: [
    "online-protractor",
    "dynamic-geometry",
    "graph-paper-generator",
    "printable-tape-measure",
  ],
  tags: [
    "printable protractor",
    "180 degree protractor",
    "360 degree protractor",
    "angle measurement",
    "geometry template",
    "drawing angles",
  ],
})
