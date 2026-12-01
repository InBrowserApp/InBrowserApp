import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  icon: "file-cog",
  tags: ["epub", "ebook", "book", "metadata", "editor", "cover", "author"],
  relatedGroups: ["epub-reading"],
  relatedTools: ["epub-reader", "epub-validator"],
})
