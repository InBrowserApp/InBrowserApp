import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: [
    "text-line-sorter",
    "list-randomizer",
    "remove-line-breaks",
    "fancy-text-generator",
  ],
  icon: "arrow-left-right",
  tags: [
    "reverse text",
    "text reverser",
    "backwards text",
    "reverse string",
    "reverse letters",
    "reverse word order",
    "reverse lines",
    "reverse list",
    "Unicode",
  ],
})
