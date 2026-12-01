import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "printer",
  tags: [
    "dpi",
    "ppi",
    "print",
    "resolution",
    "density",
    "batch",
    "jpeg",
    "png",
  ],
  relatedGroups: ["image-dimensions"],
  relatedTools: ["image-resizer", "id-photo-maker", "image-metadata-cleaner"],
})
