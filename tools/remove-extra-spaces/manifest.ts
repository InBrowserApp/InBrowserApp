import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  secondaryCategories: ["spreadsheet"],
  icon: "space",
  relatedGroups: ["text-cleanup"],
  relatedTools: [
    "remove-line-breaks",
    "unicode-invisible-character-checker",
    "rich-text-cleaner",
    "text-line-sorter",
  ],
  tags: [
    "remove extra spaces",
    "trim whitespace",
    "remove double spaces",
    "nonbreaking spaces",
    "tabs to spaces",
    "trim lines",
    "Excel TRIM",
    "collapse spaces",
  ],
})
