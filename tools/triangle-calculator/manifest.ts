import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "triangle",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "right-triangle-calculator",
    "area-calculator",
    "dynamic-geometry",
    "unit-converter",
  ],
  tags: [
    "solve triangle",
    "triangle solver",
    "law of sines",
    "law of cosines",
    "SSS",
    "SAS",
    "ASA",
    "AAS",
    "SSA",
    "triangle area",
    "trigonometry",
  ],
})
