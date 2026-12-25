import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "pdf",
  icon: "messages-square",
  tags: [
    "extract PDF comments",
    "PDF annotations",
    "PDF notes",
    "export comments",
    "PDF review",
    "PDF to CSV",
    "sticky notes",
  ],
  relatedGroups: ["pdf-content-extraction"],
  relatedTools: [
    "annotate-pdf",
    "pdf-text-extractor",
    "pdf-viewer",
    "csv-editor",
  ],
})
