import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "scan-text",
  tags: [
    "screenshot",
    "batch",
    "redact",
    "privacy",
    "ocr",
    "hide personal information",
    "black out",
  ],
  relatedGroups: ["image-privacy"],
  relatedTools: [
    "image-redactor",
    "image-to-text-converter",
    "image-metadata-cleaner",
  ],
})
