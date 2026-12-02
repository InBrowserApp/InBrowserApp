import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "signature",
  tags: ["pdf", "sign", "signature", "handwritten signature", "fill and sign"],
  relatedGroups: ["pdf-form-editing"],
  relatedTools: ["pdf-form-filler", "pdf-viewer", "verify-pdf-signatures"],
})
