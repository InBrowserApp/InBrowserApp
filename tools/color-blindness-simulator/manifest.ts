import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "eye",
  tags: [
    "color",
    "color-blindness",
    "image",
    "accessibility",
    "protan",
    "deutan",
    "tritan",
  ],
  relatedGroups: ["web-colors"],
  relatedTools: ["color-contrast-checker", "color-picker", "color-converter"],
})
