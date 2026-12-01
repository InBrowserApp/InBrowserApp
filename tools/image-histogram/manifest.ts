import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "chart-no-axes-column-increasing",
  tags: [
    "photo",
    "histogram",
    "rgb",
    "color channels",
    "brightness",
    "luminance",
    "exposure",
    "clipping",
  ],
  relatedGroups: ["image-color-analysis"],
  relatedTools: ["image-palette-extractor", "image-comparator"],
})
