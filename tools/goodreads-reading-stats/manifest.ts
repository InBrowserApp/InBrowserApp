import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["spreadsheet"],
  icon: "book-open",
  tags: [
    "Goodreads CSV export",
    "reading statistics",
    "year in books",
    "books per month",
    "reading tracker",
    "Goodreads wrapped",
    "most read authors",
  ],
  relatedTools: [
    "reading-plan-calculator",
    "kindle-clippings-to-markdown",
    "csv-editor",
    "pivot-table-generator",
  ],
})
