import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "scan-text",
  tags: [
    "font viewer",
    "ttf",
    "otf",
    "woff",
    "woff2",
    "glyphs",
    "variable font",
  ],
  relatedGroups: ["web-fonts"],
  relatedTools: [
    "font-glyph-checker",
    "local-font-book",
    "font-subset-generator",
  ],
})
