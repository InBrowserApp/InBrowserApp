import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "split",
  tags: [
    "openapi",
    "swagger",
    "api",
    "diff",
    "compare",
    "changes",
    "yaml",
    "json",
  ],
  relatedGroups: ["openapi"],
  relatedTools: [
    "openapi-viewer",
    "openapi-to-typescript-converter",
    "json-diff-path",
  ],
})
