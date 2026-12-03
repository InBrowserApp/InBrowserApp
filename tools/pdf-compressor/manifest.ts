import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "archive",
  tags: [
    "pdf",
    "compress",
    "reduce file size",
    "compress pdf to 500kb",
    "compress pdf to 1mb",
    "scanned pdf",
    "ocr",
    "offline",
  ],
  relatedGroups: ["pdf-output"],
  relatedTools: ["pdf-viewer", "pdf-info-viewer", "pdf-merger"],
})
