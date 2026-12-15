import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  secondaryCategories: ["web"],
  relatedGroups: ["urls", "text-cleanup"],
  relatedTools: [
    "url-tracking-cleaner",
    "url-parser-builder",
    "text-line-sorter",
  ],
  icon: "link-2",
  tags: [
    "url extractor",
    "link extractor",
    "extract URLs from text",
    "extract links",
    "web addresses",
    "Markdown",
    "unique URLs",
  ],
})
