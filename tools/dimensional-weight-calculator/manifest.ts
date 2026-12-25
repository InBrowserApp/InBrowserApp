import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "box",
  relatedTools: ["volume-calculator", "unit-converter", "density-calculator"],
  tags: [
    "dimensional weight",
    "volumetric weight",
    "DIM weight",
    "chargeable weight",
    "shipping",
    "parcel",
    "freight",
    "dim factor",
  ],
})
