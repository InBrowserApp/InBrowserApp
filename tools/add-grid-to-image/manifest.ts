import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "grid-3x3",
  relatedGroups: ["image-dimensions"],
  relatedTools: [
    "graph-paper-generator",
    "image-cropper",
    "image-splitter",
    "image-annotator",
  ],
  tags: [
    "add grid to image",
    "grid drawing tool",
    "photo grid overlay",
    "drawing reference",
    "rule of thirds",
    "square grid",
    "transparent grid",
  ],
})
