import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  secondaryCategories: ["diagram"],
  icon: "scan-line",
  relatedTools: ["dynamic-geometry"],
  tags: [
    "ray optics",
    "ray diagram maker",
    "geometric optics",
    "thin lens",
    "reflection",
    "light rays",
    "physics",
  ],
})
