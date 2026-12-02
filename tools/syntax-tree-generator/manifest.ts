import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  icon: "list-tree",
  relatedGroups: ["linguistics-diagrams", "text-diagram-preview"],
  tags: [
    "syntax tree",
    "constituency tree",
    "phrase structure",
    "labeled brackets",
    "linguistics",
    "tree diagram",
    "svg",
  ],
})
