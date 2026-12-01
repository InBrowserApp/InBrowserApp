import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  relatedGroups: ["bibliography-tools"],
  relatedTools: ["isbn-validator", "random-isbn-generator"],
  icon: "book-open",
  tags: [
    "bibliography",
    "citation",
    "references",
    "bibtex",
    "ris",
    "csl json",
    "apa",
    "mla",
    "chicago",
    "doi",
    "duplicates",
    "converter",
  ],
})
