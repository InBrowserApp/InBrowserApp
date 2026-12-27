import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "scan-text",
  relatedGroups: ["pdf-content-extraction", "pdf-inspection"],
  relatedTools: [
    "pdf-font-checker",
    "font-file-viewer",
    "pdf-text-extractor",
    "extract-pdf-attachments",
  ],
  tags: [
    "extract fonts",
    "embedded fonts",
    "PDF fonts",
    "TrueType",
    "OpenType",
    "CFF",
    "font subset",
    "font files",
  ],
})
