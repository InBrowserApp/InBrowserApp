import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "archive",
  tags: [
    "pdf",
    "pdf/a",
    "pdfa",
    "iso 19005",
    "archive",
    "validation",
    "converter",
  ],
  relatedGroups: ["pdf-output"],
  relatedTools: [
    "validate-pdfa",
    "pdf-viewer",
    "pdf-info-viewer",
    "pdf-compressor",
  ],
})
