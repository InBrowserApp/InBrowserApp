import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "braces",
  tags: [
    "json-ld",
    "schema.org",
    "seo",
    "structured-data",
    "schema-markup",
    "generator",
  ],
  relatedGroups: ["website-seo"],
  relatedTools: ["sitemap-xml-generator", "json-formatter"],
})
