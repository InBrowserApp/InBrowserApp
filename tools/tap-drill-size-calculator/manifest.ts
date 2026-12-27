import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["science"],
  icon: "wrench",
  tags: [
    "tap drill size calculator",
    "tap drill chart",
    "metric thread",
    "UNC",
    "UNF",
    "thread percentage",
    "cutting tap",
    "tapping drill",
    "thread pitch",
  ],
  relatedTools: [
    "bolt-circle-calculator",
    "milling-speeds-and-feeds-calculator",
    "cad-measurement",
    "unit-converter",
  ],
})
