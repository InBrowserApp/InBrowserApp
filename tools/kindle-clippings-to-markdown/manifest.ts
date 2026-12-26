import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["text"],
  icon: "highlighter",
  tags: [
    "Kindle highlights",
    "My Clippings.txt",
    "export Kindle notes",
    "Kindle clippings to Markdown",
    "Obsidian",
    "reading notes",
    "book annotations",
  ],
  relatedTools: [
    "markdown-previewer",
    "markdown-to-pdf-converter",
    "ebook-text-html-export",
    "epub-reader",
  ],
})
