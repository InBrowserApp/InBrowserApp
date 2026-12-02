import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "form-input",
  tags: [
    "pdf",
    "fillable",
    "form",
    "create",
    "form designer",
    "fields",
    "acroform",
    "offline",
  ],
  relatedGroups: ["pdf-form-editing"],
  relatedTools: ["pdf-form-filler", "pdf-viewer", "sign-pdf"],
})
