import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["developer"],
  icon: "network",
  tags: ["graphviz", "dot", "graph", "layout", "preview", "pdf", "svg"],
  relatedGroups: ["text-diagram-preview"],
  relatedTools: ["mermaid-previewer", "mermaid-to-image-converter"],
})
