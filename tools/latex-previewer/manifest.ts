import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  secondaryCategories: ["math"],
  icon: "file-text",
  tags: ["latex", "tex", "math", "document", "preview", "viewer"],
  relatedGroups: ["math-notation", "typeset-document-preview"],
  relatedTools: ["typst-viewer", "typst-to-pdf-converter"],
})
