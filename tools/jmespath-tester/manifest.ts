import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "search",
  tags: ["code", "jmespath", "json", "query", "filter", "search", "data"],
  relatedGroups: ["json-query", "json-inspection"],
  relatedTools: ["jsonpath-tester", "json-formatter"],
})
