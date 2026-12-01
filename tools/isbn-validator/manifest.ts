import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["book-identifiers"],
  relatedTools: ["random-isbn-generator", "bibliography-converter"],
  icon: "file-text",
  tags: ["isbn", "validator", "checksum", "book", "publishing"],
})
