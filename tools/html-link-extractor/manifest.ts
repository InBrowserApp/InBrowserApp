import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  secondaryCategories: ["text"],
  relatedGroups: ["urls"],
  relatedTools: [
    "url-extractor",
    "html-to-text-converter",
    "url-parser-builder",
  ],
  icon: "link-2",
  tags: [
    "HTML link extractor",
    "anchor text",
    "href",
    "relative URL",
    "extract links from HTML",
    "links to CSV",
    "nofollow",
  ],
})
