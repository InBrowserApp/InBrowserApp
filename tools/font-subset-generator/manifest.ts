import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "case-sensitive",
  tags: ["font", "subset", "woff2", "ttf", "otf", "typography", "compression"],
  relatedGroups: ["web-fonts"],
  relatedTools: ["font-to-woff2", "local-font-book"],
})
