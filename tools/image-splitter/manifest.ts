import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "grid-3x3",
  relatedGroups: ["image-dimensions"],
  relatedTools: [
    "image-cropper",
    "image-combiner",
    "sprite-sheet-tool",
    "image-resizer",
  ],
  tags: [
    "image splitter",
    "split photo",
    "slice image",
    "image grid",
    "panorama",
    "carousel",
    "tiles",
    "screenshot",
  ],
})
