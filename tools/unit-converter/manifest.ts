import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "ruler",
  tags: [
    "unit converter",
    "measurement",
    "length",
    "weight",
    "temperature",
    "metric imperial",
  ],
  relatedGroups: ["unit-conversion"],
  relatedTools: ["number-base-converter"],
})
