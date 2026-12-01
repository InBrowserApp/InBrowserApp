import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "globe",
  tags: ["sitemap", "xml", "seo", "crawler", "generator", "website"],
  relatedGroups: ["search-crawler-files"],
  relatedTools: ["robots-txt-generator", "xml-to-json-converter"],
})
