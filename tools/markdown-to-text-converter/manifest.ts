import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  secondaryCategories: ["document"],
  icon: "remove-formatting",
  tags: [
    "markdown",
    "markdown to text",
    "md to txt",
    "plain text",
    "strip markdown",
    "remove formatting",
  ],
  relatedGroups: ["markdown-publishing", "markdown-authoring"],
  relatedTools: [
    "markdown-previewer",
    "markdown-to-word-converter",
    "rich-text-cleaner",
  ],
})
