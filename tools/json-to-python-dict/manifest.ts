import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: [
    "JSON to Python",
    "Python dictionary",
    "JSON to dict",
    "Python list",
    "json.loads",
    "Python literal",
    "test fixture",
  ],
  relatedTools: [
    "json-to-pydantic",
    "json-formatter",
    "json-repair",
    "json-string-escape-unescape",
  ],
})
