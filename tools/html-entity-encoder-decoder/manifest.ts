import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "globe",
  tags: ["html", "entity", "encoding", "decoding", "escape", "web"],
  relatedGroups: ["web-text-encoding"],
  relatedTools: ["unicode-escape-unescape", "url-component-encoder-decoder"],
})
