import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "braces",
  tags: [
    "code",
    "formatter",
    "prettier",
    "javascript",
    "typescript",
    "json",
    "html",
    "css",
    "markdown",
    "yaml",
  ],
  relatedGroups: ["code-formatting"],
  relatedTools: ["json-formatter", "code-screenshot-generator"],
})
