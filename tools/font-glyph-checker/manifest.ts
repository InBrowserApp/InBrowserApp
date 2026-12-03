import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "scan-text",
  tags: [
    "font",
    "glyph",
    "coverage",
    "missing",
    "unicode",
    "cjk",
    "typography",
  ],
  relatedGroups: ["web-fonts"],
  relatedTools: ["font-subset-generator", "local-font-book", "font-to-woff2"],
})
