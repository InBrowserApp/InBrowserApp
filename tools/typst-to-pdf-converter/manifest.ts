import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: ["typst", "typ", "pdf", "converter", "export", "math", "local"],
  relatedGroups: ["typst-document"],
  relatedTools: ["typst-viewer", "pdf-viewer"],
})
