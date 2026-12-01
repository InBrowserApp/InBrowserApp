import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["markdown-authoring"],
  relatedTools: ["markdown-previewer", "markdown-local-link-checker"],
  icon: "list-tree",
  tags: [
    "markdown",
    "toc",
    "table of contents",
    "headings",
    "github",
    "readme",
  ],
})
