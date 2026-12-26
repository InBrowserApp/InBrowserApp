import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "search",
  relatedGroups: ["search-crawler-files", "website-seo"],
  tags: [
    "robots.txt tester",
    "robots.txt checker",
    "Googlebot",
    "crawler",
    "SEO",
    "user-agent",
    "allow",
    "disallow",
  ],
  relatedTools: [
    "robots-txt-generator",
    "sitemap-xml-generator",
    "hreflang-checker",
    "url-parser-builder",
  ],
})
