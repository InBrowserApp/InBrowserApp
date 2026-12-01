import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: ["text-statistics", "text-line-sorter"],
  icon: "case-sensitive",
  tags: [
    "case",
    "converter",
    "camelCase",
    "PascalCase",
    "snake_case",
    "kebab-case",
    "text",
    "naming",
    "convention",
  ],
})
