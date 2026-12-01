import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "languages",
  tags: ["hreflang", "seo", "international", "html", "sitemap", "validator"],
  relatedGroups: ["website-seo", "search-crawler-files"],
  relatedTools: ["sitemap-xml-generator", "json-ld-generator"],
})
