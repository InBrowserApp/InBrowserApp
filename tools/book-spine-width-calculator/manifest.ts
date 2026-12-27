import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["document"],
  icon: "book-open",
  relatedTools: [
    "paper-weight-calculator",
    "print-size-calculator",
    "pdf-bleed-checker",
  ],
  tags: [
    "book spine width",
    "paperback cover size",
    "KDP spine calculator",
    "book cover template",
    "trim size",
    "paper thickness",
    "pages per inch",
    "bleed",
    "SVG",
  ],
})
