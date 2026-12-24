import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  icon: "file-json-2",
  relatedGroups: ["json-inspection"],
  tags: [
    "flatten JSON",
    "JSON flattener",
    "unflatten JSON",
    "nested JSON",
    "dot notation",
    "key paths",
    "JSON arrays",
    "translation keys",
  ],
  relatedTools: [
    "json-formatter",
    "jsonpath-tester",
    "json-to-csv-converter",
    "merge-json-files",
  ],
})
