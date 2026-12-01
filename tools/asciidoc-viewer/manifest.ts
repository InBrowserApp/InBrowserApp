import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["asciidoc", "adoc", "manual", "document", "viewer"],
  relatedGroups: ["asciidoc"],
  relatedTools: ["asciidoc-to-html-converter", "asciidoc-to-pdf-converter"],
})
