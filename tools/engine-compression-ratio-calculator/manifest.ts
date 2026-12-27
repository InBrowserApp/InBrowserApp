import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "car",
  tags: [
    "engine compression ratio calculator",
    "static compression ratio",
    "piston dome",
    "piston dish",
    "head gasket",
    "deck clearance",
    "combustion chamber",
    "bore and stroke",
  ],
  relatedTools: [
    "engine-displacement-calculator",
    "volume-calculator",
    "2-stroke-mix-calculator",
  ],
})
