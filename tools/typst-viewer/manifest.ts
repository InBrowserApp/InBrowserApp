import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  icon: "file-text",
  tags: ["typst", "typ", "document", "viewer", "reader", "math", "local"],
  relatedGroups: ["typst-document"],
  relatedTools: ["typst-to-pdf-converter", "latex-previewer"],
})
