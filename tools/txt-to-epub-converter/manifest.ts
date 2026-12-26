import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["document"],
  icon: "book-open",
  tags: [
    "TXT to EPUB",
    "plain text",
    "text to ebook",
    "EPUB 3",
    "novel",
    "chapter detection",
    "table of contents",
  ],
  relatedGroups: ["epub-reading"],
  relatedTools: [
    "epub-reader",
    "markdown-html-to-epub-converter",
    "epub-metadata-editor",
    "text-encoding-converter",
  ],
})
