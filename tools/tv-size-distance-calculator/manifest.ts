import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "device",
  secondaryCategories: ["math"],
  icon: "monitor",
  relatedGroups: ["display-tests"],
  tags: [
    "TV size calculator",
    "TV viewing distance",
    "how far to sit from TV",
    "horizontal field of view",
    "TV dimensions",
    "home theater",
    "16:9",
  ],
  relatedTools: [
    "screen-size-ppi-calculator",
    "projector-throw-distance-calculator",
    "room-layout-planner",
    "aspect-ratio-calculator",
  ],
})
