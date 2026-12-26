import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "layers",
  relatedTools: [
    "image-background-remover",
    "transparent-image-trimmer",
    "add-border-to-image",
    "image-resizer",
  ],
  tags: [
    "outline image",
    "add outline to PNG",
    "sticker outline",
    "white outline",
    "stroke",
    "transparent background",
    "cutout",
    "logo",
  ],
})
