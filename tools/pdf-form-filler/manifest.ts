import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  icon: "file-pen-line",
  tags: ["pdf", "form", "fill", "fillable", "acroform", "flatten", "offline"],
  relatedGroups: ["pdf-form-editing"],
  relatedTools: ["pdf-viewer", "pdf-info-viewer"],
})
