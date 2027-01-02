import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "wheat",
  relatedGroups: ["numeric-calculations"],
  tags: [
    "desired dough temperature calculator",
    "DDT",
    "mixing water temperature",
    "friction factor",
    "final dough temperature",
    "preferment",
    "bread baking",
    "sourdough",
  ],
  relatedTools: [
    "bakers-percentage-calculator",
    "sourdough-starter-calculator",
    "pizza-dough-calculator",
    "yeast-converter",
  ],
})
