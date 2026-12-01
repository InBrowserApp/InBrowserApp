import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "archive",
  tags: [
    "pdf",
    "compress",
    "reduce file size",
    "scanned pdf",
    "ocr",
    "offline",
  ],
  relatedGroups: ["pdf-output"],
  relatedTools: ["pdf-viewer", "pdf-info-viewer", "pdf-merger"],
})
