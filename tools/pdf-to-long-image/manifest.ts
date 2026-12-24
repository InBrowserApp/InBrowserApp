import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["image"],
  icon: "gallery-vertical",
  relatedGroups: ["pdf-image-conversion"],
  relatedTools: [
    "pdf-to-image-converter",
    "image-combiner",
    "pdf-page-organizer",
    "image-to-pdf-converter",
  ],
  tags: [
    "PDF to long image",
    "PDF to single image",
    "PDF to one JPG",
    "combine PDF pages into one PNG",
    "stitch PDF pages",
    "continuous image",
    "scrolling screenshot",
  ],
})
