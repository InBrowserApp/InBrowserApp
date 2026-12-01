import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "image",
  tags: ["html", "css", "color", "named-color", "hex", "rgb", "reference"],
  relatedGroups: ["web-colors"],
  relatedTools: ["color-picker", "color-converter"],
})
