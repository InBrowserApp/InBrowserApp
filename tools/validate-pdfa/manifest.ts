import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "badge-check",
  tags: [
    "pdf",
    "pdf/a",
    "pdfa",
    "iso 19005",
    "validator",
    "conformance",
    "compliance",
    "verapdf",
    "archive",
  ],
  relatedGroups: ["pdf-inspection"],
  relatedTools: ["pdf-to-pdfa-converter", "pdf-info-viewer"],
})
