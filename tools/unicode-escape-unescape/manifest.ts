import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "globe",
  tags: ["unicode", "escape", "unescape", "encoding", "text"],
  relatedGroups: ["web-text-encoding"],
  relatedTools: [
    "html-entity-encoder-decoder",
    "url-component-encoder-decoder",
  ],
})
