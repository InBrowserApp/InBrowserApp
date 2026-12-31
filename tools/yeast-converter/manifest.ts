import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "wheat",
  relatedGroups: ["numeric-calculations"],
  relatedTools: [
    "bakers-percentage-calculator",
    "pizza-dough-calculator",
    "cups-to-grams-converter",
    "recipe-scaler",
  ],
  tags: [
    "yeast conversion calculator",
    "fresh yeast to dry yeast",
    "active dry yeast",
    "instant yeast",
    "cake yeast",
    "yeast teaspoons to grams",
    "yeast packets",
    "baking",
  ],
})
