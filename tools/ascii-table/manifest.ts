import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  icon: "table-2",
  relatedGroups: ["text-encoding"],
  relatedTools: [
    "text-to-binary-converter",
    "number-base-converter",
    "unicode-escape-unescape",
    "unicode-invisible-character-checker",
  ],
  tags: [
    "ASCII table",
    "ASCII chart",
    "ASCII codes",
    "ASCII character lookup",
    "decimal",
    "hex",
    "octal",
    "binary",
    "control characters",
    "CR LF",
  ],
})
