import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  secondaryCategories: ["developer"],
  icon: "quote",
  tags: [
    "json",
    "json escape",
    "json unescape",
    "escape quotes",
    "unescape string",
    "stringify",
    "backslash",
    "newline",
  ],
  relatedGroups: ["json-inspection", "web-text-encoding"],
  relatedTools: ["json-formatter", "unicode-escape-unescape", "json-repair"],
})
