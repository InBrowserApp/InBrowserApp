import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "file-json-2",
  tags: ["code", "json", "formatter", "prettifier"],
  relatedGroups: ["json-inspection", "code-formatting"],
  relatedTools: ["json-repair", "json-schema-validator", "jsonpath-tester"],
})
