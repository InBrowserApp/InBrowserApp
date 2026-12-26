import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  secondaryCategories: ["3d-cad"],
  icon: "cylinder",
  tags: [
    "pipe volume calculator",
    "pipe capacity",
    "water in pipe",
    "gallons per foot",
    "liters per meter",
    "inside diameter",
    "pipe bore",
    "plumbing",
    "irrigation",
  ],
  relatedTools: [
    "pipe-flow-rate-calculator",
    "tank-volume-calculator",
    "metal-weight-calculator",
    "unit-converter",
  ],
})
