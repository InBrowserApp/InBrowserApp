import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "search",
  tags: ["code", "jsonpath", "json", "query", "filter", "selector", "data"],
  relatedGroups: ["json-inspection", "json-query"],
  relatedTools: ["jmespath-tester", "json-formatter"],
})
