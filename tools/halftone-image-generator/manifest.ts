import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "circle-dot",
  relatedGroups: ["image-color-analysis"],
  tags: [
    "halftone generator",
    "halftone dots",
    "comic book effect",
    "newspaper photo",
    "dot screen",
    "halftone pattern",
  ],
  relatedTools: [
    "image-dithering",
    "duotone-image-generator",
    "posterize-image",
    "image-resizer",
  ],
})
