import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  icon: "search",
  tags: [
    "SEO",
    "meta tags",
    "meta description",
    "title tag",
    "Open Graph",
    "Twitter card",
    "canonical URL",
    "search preview",
    "HTML head",
  ],
  relatedGroups: ["website-seo"],
  relatedTools: [
    "json-ld-generator",
    "hreflang-checker",
    "robots-txt-generator",
  ],
})
