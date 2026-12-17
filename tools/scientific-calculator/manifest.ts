import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["science"],
  relatedGroups: ["numeric-calculations"],
  icon: "calculator",
  relatedTools: [
    "scientific-notation-converter",
    "fraction-calculator",
    "right-triangle-calculator",
    "equation-editor",
  ],
  tags: [
    "scientific calculator",
    "online calculator",
    "trigonometry",
    "sine cosine tangent",
    "logarithm",
    "exponents",
    "square root",
    "factorial",
    "degrees radians",
    "math expressions",
  ],
})
