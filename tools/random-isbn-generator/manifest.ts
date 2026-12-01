import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "random",
  relatedGroups: ["book-identifiers"],
  relatedTools: ["isbn-validator", "barcode-generator"],
  icon: "book-open",
  tags: [
    "random",
    "isbn",
    "isbn-10",
    "isbn-13",
    "generator",
    "checksum",
    "book",
  ],
})
