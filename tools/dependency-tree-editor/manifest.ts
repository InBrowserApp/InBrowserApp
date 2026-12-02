import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  icon: "network",
  relatedGroups: ["linguistics-diagrams"],
  relatedTools: ["syntax-tree-generator"],
  tags: [
    "dependency tree",
    "dependency grammar",
    "ConLL-U",
    "universal dependencies",
    "dependency graph",
    "syntactic annotation",
  ],
})
