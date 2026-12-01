import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "table-2",
  tags: [
    "color",
    "contrast",
    "palette",
    "matrix",
    "accessibility",
    "wcag",
    "hex",
  ],
  relatedGroups: ["web-colors"],
  relatedTools: [
    "color-contrast-checker",
    "color-blindness-simulator",
    "color-picker",
  ],
})
