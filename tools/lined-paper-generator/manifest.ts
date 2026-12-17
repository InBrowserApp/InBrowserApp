import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["document"],
  icon: "file-text",
  relatedTools: [
    "graph-paper-generator",
    "staff-paper-generator",
    "chinese-handwriting-worksheet-generator",
    "printer-test-page-generator",
  ],
  tags: [
    "lined paper generator",
    "printable lined paper",
    "ruled paper",
    "college ruled",
    "wide ruled",
    "narrow ruled",
    "handwriting practice",
    "notebook paper",
    "PDF",
  ],
})
