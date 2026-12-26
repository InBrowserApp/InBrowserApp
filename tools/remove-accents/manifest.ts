import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  icon: "remove-formatting",
  relatedGroups: ["text-cleanup"],
  relatedTools: [
    "unicode-normalizer",
    "slug-generator",
    "case-converter",
    "text-diff",
  ],
  tags: [
    "remove accents",
    "accent remover",
    "strip diacritics",
    "unaccent",
    "Latin letters",
    "accent insensitive search",
  ],
})
