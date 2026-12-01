import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "file-json-2",
  tags: ["code", "json", "diff", "patch", "pointer", "compare", "jsonpath"],
  relatedGroups: ["json-inspection"],
  relatedTools: ["json-patch-applier", "json-formatter"],
})
