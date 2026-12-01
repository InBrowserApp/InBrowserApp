import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "image",
  tags: [
    "color",
    "contrast",
    "accessibility",
    "wcag",
    "a11y",
    "foreground",
    "background",
  ],
  relatedGroups: ["web-colors"],
  relatedTools: ["color-picker", "color-converter"],
})
