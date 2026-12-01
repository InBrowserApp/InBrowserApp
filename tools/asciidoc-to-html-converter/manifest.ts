import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["asciidoc", "adoc", "html", "document", "converter"],
  relatedGroups: ["asciidoc"],
  relatedTools: ["asciidoc-viewer", "asciidoc-to-pdf-converter"],
})
