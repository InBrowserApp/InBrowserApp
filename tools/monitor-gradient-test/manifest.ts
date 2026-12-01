import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["display-tests"],
  relatedTools: ["dead-pixel-test", "refresh-rate-test"],
  icon: "columns-2",
  tags: [
    "monitor",
    "display",
    "grayscale",
    "gradient",
    "color banding",
    "levels",
  ],
})
