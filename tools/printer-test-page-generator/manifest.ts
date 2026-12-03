import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["device"],
  icon: "printer",
  tags: [
    "printer test page",
    "print quality",
    "cmyk",
    "grayscale",
    "alignment",
    "a4",
    "us letter",
  ],
  relatedTools: ["pdf-viewer", "pdf-to-grayscale", "mailing-label-printer"],
})
