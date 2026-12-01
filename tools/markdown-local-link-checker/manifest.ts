import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["markdown-authoring"],
  relatedTools: ["markdown-previewer", "markdown-toc-generator"],
  icon: "link-2",
  tags: [
    "markdown",
    "broken links",
    "link checker",
    "anchors",
    "github",
    "readme",
  ],
})
