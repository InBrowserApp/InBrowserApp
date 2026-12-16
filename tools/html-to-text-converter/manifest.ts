import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  secondaryCategories: ["web"],
  icon: "remove-formatting",
  relatedTools: [
    "html-to-markdown-converter",
    "rich-text-cleaner",
    "markdown-to-text-converter",
  ],
  tags: [
    "html to text",
    "strip html",
    "strip tags",
    "remove html tags",
    "html to txt",
    "html to plain text",
    "extract text",
    "decode html entities",
  ],
})
