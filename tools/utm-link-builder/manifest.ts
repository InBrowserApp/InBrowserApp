import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "link-2",
  tags: ["utm", "url", "link", "campaign", "analytics", "ga4", "builder"],
  relatedGroups: ["urls", "website-seo"],
  relatedTools: ["url-tracking-cleaner", "url-parser-builder"],
})
