import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "globe",
  tags: ["url", "encoding", "decoding", "percent", "uri", "text"],
  relatedGroups: ["urls"],
  relatedTools: ["url-parser-builder", "html-entity-encoder-decoder"],
})
