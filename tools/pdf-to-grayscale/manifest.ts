import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "image",
  tags: [
    "pdf",
    "grayscale",
    "greyscale",
    "black and white",
    "monochrome",
    "color",
    "printing",
  ],
  relatedGroups: ["pdf-output"],
  relatedTools: [
    "pdf-booklet-pages-per-sheet",
    "pdf-compressor",
    "pdf-to-image-converter",
  ],
})
