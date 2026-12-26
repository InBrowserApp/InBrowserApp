import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "car",
  tags: [
    "engine displacement calculator",
    "engine size",
    "bore and stroke",
    "swept volume",
    "engine cc calculator",
    "cubic inches",
    "motorcycle",
    "cylinder capacity",
  ],
  relatedTools: [
    "volume-calculator",
    "2-stroke-mix-calculator",
    "gear-ratio-calculator",
  ],
})
