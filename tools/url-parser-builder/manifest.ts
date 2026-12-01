import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "globe",
  tags: ["url", "parser", "builder", "uri", "query", "protocol", "hostname"],
  relatedGroups: ["urls"],
  relatedTools: ["url-component-encoder-decoder", "slug-generator"],
})
