import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "blend",
  relatedGroups: ["image-color-analysis"],
  relatedTools: [
    "image-background-remover",
    "image-watermark",
    "transparent-image-trimmer",
    "image-to-png-converter",
  ],
  tags: [
    "image opacity",
    "image transparency",
    "change opacity",
    "transparent PNG",
    "semi-transparent image",
    "fade image",
    "alpha channel",
    "photo overlay",
  ],
})
