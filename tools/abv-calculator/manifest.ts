import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "flask-conical",
  tags: [
    "ABV calculator",
    "alcohol by volume",
    "beer alcohol calculator",
    "hydrometer",
    "specific gravity",
    "original gravity",
    "final gravity",
    "apparent attenuation",
    "cider",
    "OG FG",
  ],
  relatedTools: [
    "percentage-calculator",
    "unit-converter",
    "water-hardness-converter",
  ],
})
