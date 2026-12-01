import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "file-json-2",
  tags: ["json", "json patch", "RFC 6902", "JSON Pointer", "patch", "diff"],
  relatedGroups: ["json-inspection"],
  relatedTools: ["json-diff-path", "json-formatter"],
})
