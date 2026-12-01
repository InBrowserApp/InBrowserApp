import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["music"],
  icon: "file-image",
  tags: [
    "musicxml",
    "mxl",
    "musicxml to png",
    "musicxml to svg",
    "sheet music",
    "score image",
    "measure excerpt",
  ],
  relatedGroups: ["musicxml-notation"],
  relatedTools: ["musicxml-viewer", "musicxml-to-pdf-converter"],
})
