import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["math"],
  icon: "layers",
  relatedTools: [
    "print-size-calculator",
    "resize-pdf-pages",
    "paper-weight-calculator",
    "pdf-bleed-checker",
  ],
  tags: [
    "paper size comparison",
    "A4 vs Letter",
    "A3 to A4",
    "A5",
    "ISO 216",
    "JIS B5",
    "Legal",
    "Tabloid",
    "print scaling",
    "photocopy percentage",
  ],
})
