import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "image",
  tags: ["color", "picker", "eyedropper", "image", "hex", "rgb"],
  relatedGroups: ["web-colors"],
  relatedTools: [
    "color-converter",
    "color-contrast-checker",
    "html-color-names",
  ],
})
