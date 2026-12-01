import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "globe",
  tags: [
    "robots",
    "robots-txt",
    "seo",
    "crawler",
    "sitemap",
    "generator",
    "web",
  ],
  relatedGroups: ["search-crawler-files"],
  relatedTools: ["sitemap-xml-generator", "url-parser-builder"],
})
