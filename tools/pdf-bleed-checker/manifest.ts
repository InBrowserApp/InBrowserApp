import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "ruler",
  tags: [
    "pdf",
    "bleed",
    "trimbox",
    "bleedbox",
    "preflight",
    "page size",
    "print",
  ],
  relatedGroups: ["pdf-inspection"],
  relatedTools: ["pdf-info-viewer", "crop-pdf", "resize-pdf-pages"],
})
