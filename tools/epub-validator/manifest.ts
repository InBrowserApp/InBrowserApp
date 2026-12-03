import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "ebook",
  secondaryCategories: ["document"],
  icon: "file-check",
  tags: ["epub", "epubcheck", "ebook", "validator", "publishing"],
  relatedGroups: ["epub-reading"],
  relatedTools: ["epub-reader", "epub-metadata-editor"],
})
