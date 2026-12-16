import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  relatedGroups: ["number-notation", "numeric-calculations"],
  relatedTools: [
    "significant-figures-calculator",
    "number-base-converter",
    "unit-converter",
  ],
  icon: "superscript",
  tags: [
    "scientific notation converter",
    "standard form",
    "decimal notation",
    "E notation",
    "engineering notation",
    "powers of ten",
    "exponential notation",
  ],
})
