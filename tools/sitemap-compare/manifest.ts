import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "file-diff",
  tags: ["sitemap", "xml", "seo", "compare", "diff", "duplicate", "migration"],
  relatedGroups: ["website-seo", "search-crawler-files"],
  relatedTools: ["sitemap-xml-generator", "hreflang-checker"],
})
