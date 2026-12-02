import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["image"],
  icon: "layout-grid",
  tags: [
    "video",
    "contact-sheet",
    "thumbnail",
    "grid",
    "frame",
    "timestamp",
    "mp4",
    "webm",
    "png",
  ],
  relatedGroups: ["video-track-extraction", "image-composition"],
  relatedTools: [
    "video-frame-extractor",
    "photo-contact-sheet-generator",
    "mov-to-mp4-converter",
  ],
})
