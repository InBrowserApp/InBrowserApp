import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "braces",
  tags: ["code", "curl", "http", "converter", "api"],
  relatedGroups: ["http-development"],
  relatedTools: ["har-analyzer", "url-parser-builder"],
})
