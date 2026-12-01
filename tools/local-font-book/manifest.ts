import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "globe",
  tags: ["web", "font", "typography", "local-fonts", "design", "reference"],
  relatedGroups: ["web-fonts"],
  relatedTools: ["font-subset-generator", "font-to-woff2"],
})
