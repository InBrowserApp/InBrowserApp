import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  icon: "book-open",
  tags: ["epub", "ebook", "book", "reader", "viewer", "offline", "document"],
  relatedGroups: ["epub-reading"],
  relatedTools: [
    "epub-metadata-editor",
    "epub-validator",
    "epub-to-kepub-converter",
  ],
})
