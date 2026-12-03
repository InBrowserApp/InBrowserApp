import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  icon: "scan-line",
  relatedTools: ["chemistry-lab-diagram-maker", "dynamic-geometry"],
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
