import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["pdf"],
  icon: "file-text",
  tags: [
    "mermaid",
    "mmd",
    "pdf",
    "svg",
    "vector",
    "diagram",
    "flowchart",
    "print",
  ],
  relatedGroups: ["mermaid-diagram"],
  relatedTools: ["mermaid-previewer", "mermaid-to-image-converter"],
})
