import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["science"],
  icon: "drill",
  tags: [
    "drill bit size chart",
    "drill size converter",
    "number drills",
    "letter drills",
    "fractional inches",
    "metric drill bits",
    "drill diameter",
    "machining",
  ],
  relatedTools: [
    "tap-drill-size-calculator",
    "bolt-circle-calculator",
    "milling-speeds-and-feeds-calculator",
    "unit-converter",
  ],
})
