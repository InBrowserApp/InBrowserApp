import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "film",
  relatedGroups: ["image-dimensions"],
  relatedTools: [
    "gif-compressor",
    "image-resizer",
    "gif-maker",
    "animation-frame-extractor",
  ],
  tags: [
    "gif resizer",
    "resize animated gif",
    "change GIF dimensions",
    "scale gif",
    "make gif smaller",
    "gif width",
    "resize animation",
  ],
})
