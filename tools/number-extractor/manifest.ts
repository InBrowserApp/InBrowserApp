import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  icon: "hash",
  relatedGroups: ["text-cleanup"],
  relatedTools: [
    "phone-number-extractor",
    "comma-separated-list-converter",
    "text-line-sorter",
    "regex-tester-replacer",
  ],
  tags: [
    "number extractor",
    "extract numbers from text",
    "digits only",
    "extract numbers from strings",
    "decimal numbers",
    "numeric IDs",
  ],
})
