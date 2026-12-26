import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: [
    "JSON to PHP",
    "associative array",
    "PHP array",
    "json_decode",
    "PHP configuration",
    "fixture",
  ],
  relatedTools: [
    "json-formatter",
    "json-to-sql-insert-converter",
    "json-to-yaml-converter",
    "json-string-escape-unescape",
  ],
})
