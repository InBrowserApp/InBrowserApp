import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "globe",
  tags: ["slug", "url", "seo", "permalink", "text", "converter"],
  relatedGroups: ["urls"],
  relatedTools: ["url-component-encoder-decoder", "url-parser-builder"],
})
