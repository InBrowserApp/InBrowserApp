import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "droplets",
  relatedGroups: ["construction-materials"],
  tags: [
    "pond liner calculator",
    "garden pond",
    "EPDM liner",
    "pond liner size",
    "roll width",
    "liner overlap",
    "pond underlay",
  ],
  relatedTools: [
    "pool-volume-calculator",
    "gravel-calculator",
    "paver-calculator",
    "soil-calculator",
  ],
})
