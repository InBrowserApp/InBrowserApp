import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  secondaryCategories: ["document"],
  icon: "scan-text",
  relatedGroups: ["image-color-analysis"],
  tags: [
    "document scan cleaner",
    "remove shadows from document",
    "clean up scanned image",
    "whiten paper background",
    "adaptive threshold",
    "black and white scan",
    "receipt",
    "OCR",
  ],
  relatedTools: [
    "image-perspective-corrector",
    "image-to-text-converter",
    "image-to-pdf-converter",
    "image-brightness-contrast",
  ],
})
