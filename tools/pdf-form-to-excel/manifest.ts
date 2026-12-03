import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["spreadsheet"],
  icon: "table-2",
  tags: ["pdf", "forms", "acroform", "batch", "extract", "excel", "xlsx"],
  relatedGroups: ["pdf-form-editing", "pdf-content-extraction"],
  relatedTools: [
    "pdf-form-filler",
    "extract-pdf-tables",
    "create-fillable-pdf",
  ],
})
