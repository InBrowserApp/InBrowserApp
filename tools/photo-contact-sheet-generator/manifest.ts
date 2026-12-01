import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["pdf"],
  icon: "layout-grid",
  tags: [
    "photo",
    "image",
    "contact-sheet",
    "print",
    "layout",
    "pdf",
    "photo-index",
  ],
  relatedGroups: ["image-composition", "pdf-image-conversion"],
  relatedTools: ["id-photo-maker", "image-to-pdf-converter", "image-combiner"],
})
