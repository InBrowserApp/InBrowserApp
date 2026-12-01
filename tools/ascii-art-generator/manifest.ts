import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-art"],
  relatedTools: ["case-converter"],
  icon: "binary",
  tags: ["ascii", "art", "text", "generator", "figlet", "banner", "font"],
})
