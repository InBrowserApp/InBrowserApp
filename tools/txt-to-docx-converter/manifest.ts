import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  icon: "file-pen-line",
  tags: [
    "TXT to DOCX",
    "text to Word",
    "plain text",
    "Microsoft Word",
    "editable document",
    "UTF-8",
  ],
  relatedGroups: ["word-document"],
  relatedTools: [
    "docx-to-txt-converter",
    "markdown-to-word-converter",
    "text-to-pdf-converter",
    "text-encoding-converter",
  ],
})
