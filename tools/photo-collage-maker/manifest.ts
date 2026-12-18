import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "layout-grid",
  tags: [
    "photo collage",
    "picture grid",
    "photo montage",
    "story",
    "photo layout",
    "crop",
    "PNG",
  ],
  relatedGroups: ["image-composition"],
  relatedTools: [
    "image-combiner",
    "image-cropper",
    "photo-contact-sheet-generator",
  ],
})
