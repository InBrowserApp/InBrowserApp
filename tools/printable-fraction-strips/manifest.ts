import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["pdf"],
  icon: "table-2",
  tags: [
    "printable fraction strips",
    "fraction wall",
    "fraction bars",
    "fraction tiles",
    "equivalent fractions",
    "unit fractions",
    "blank fraction strips",
    "fraction chart",
    "math manipulatives",
  ],
  relatedTools: [
    "fraction-calculator",
    "number-line-generator",
    "math-worksheet-generator",
  ],
})
