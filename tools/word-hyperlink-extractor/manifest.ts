import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  icon: "link-2",
  tags: [
    "extract hyperlinks from Word",
    "DOCX links",
    "extract URLs",
    "link text",
    "bookmarks",
    "CSV",
  ],
  relatedTools: [
    "word-comment-extractor",
    "docx-to-markdown-converter",
    "url-extractor",
    "pdf-link-extractor",
    "excel-hyperlink-extractor",
  ],
})
