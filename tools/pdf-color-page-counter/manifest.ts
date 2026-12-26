import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "pdf",
  icon: "palette",
  tags: [
    "PDF color pages",
    "colour page counter",
    "black and white",
    "monochrome",
    "page ranges",
    "color printing",
    "grayscale",
  ],
  relatedGroups: ["pdf-output"],
  relatedTools: [
    "pdf-to-grayscale",
    "pdf-splitter",
    "pdf-page-organizer",
    "pdf-viewer",
  ],
})
