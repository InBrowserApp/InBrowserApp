import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  icon: "merge",
  relatedGroups: ["json-inspection"],
  relatedTools: [
    "json-formatter",
    "json-diff-path",
    "json-jsonl-converter",
    "json-patch-applier",
  ],
  tags: [
    "merge JSON files",
    "JSON merger",
    "combine JSON",
    "append JSON arrays",
    "deep merge",
    "nested objects",
    "configuration files",
  ],
})
