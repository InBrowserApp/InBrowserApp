import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: [
    "image",
    "compress",
    "maximum",
    "file size",
    "kb",
    "resize",
    "pixels",
    "dimensions",
    "upload",
    "jpg",
    "webp",
  ],
  relatedGroups: ["image-file-optimization"],
  relatedTools: ["png-optimizer", "image-resizer"],
})
