import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "case-sensitive",
  tags: [
    "font",
    "woff2",
    "ttf",
    "otf",
    "truetype",
    "opentype",
    "webfont",
    "converter",
    "compression",
  ],
  relatedGroups: ["web-fonts"],
  relatedTools: ["font-subset-generator", "local-font-book"],
})
