import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["image", "developer"],
  icon: "blocks",
  tags: [
    "mermaid",
    "diagram",
    "flowchart",
    "mmd",
    "png",
    "svg",
    "jpg",
    "jpeg",
    "webp",
    "image",
  ],
  relatedGroups: ["mermaid-diagram"],
  relatedTools: ["mermaid-previewer", "mermaid-to-pdf-converter"],
})
