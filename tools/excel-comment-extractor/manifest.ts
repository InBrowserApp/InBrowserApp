import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "messages-square",
  tags: [
    "Excel comments",
    "Excel notes",
    "export comments to CSV",
    "XLSX",
    "XLSM",
    "cell notes",
    "threaded comments",
    "replies",
  ],
  relatedTools: [
    "excel-formula-extractor",
    "xlsx-viewer",
    "excel-hyperlink-extractor",
    "word-comment-extractor",
  ],
})
