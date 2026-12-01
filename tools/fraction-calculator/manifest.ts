import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  relatedGroups: ["math-calculators"],
  relatedTools: ["percentage-change-calculator", "unit-converter"],
  icon: "calculator",
  tags: [
    "fractions",
    "mixed numbers",
    "simplify fractions",
    "fraction arithmetic",
    "common denominator",
  ],
})
