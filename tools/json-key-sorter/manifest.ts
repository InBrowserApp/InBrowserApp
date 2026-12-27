import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "list-ordered",
  relatedGroups: ["json-inspection", "code-formatting"],
  relatedTools: [
    "json-formatter",
    "json-diff-path",
    "json-repair",
    "json-redactor",
  ],
  tags: [
    "sort JSON",
    "JSON key sorter",
    "alphabetize keys",
    "recursive sort",
    "object properties",
    "sort keys",
    "jq -S",
    "JSON diff",
  ],
})
