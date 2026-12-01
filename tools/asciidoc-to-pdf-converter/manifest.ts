import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: ["asciidoc", "adoc", "pdf", "document", "converter"],
  relatedGroups: ["asciidoc"],
  relatedTools: ["asciidoc-viewer", "asciidoc-to-html-converter"],
})
