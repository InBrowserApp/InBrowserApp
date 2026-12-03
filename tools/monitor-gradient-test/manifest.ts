import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "device",
  relatedGroups: ["display-tests"],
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
