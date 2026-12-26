import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "3d-cad",
  secondaryCategories: ["math"],
  icon: "scissors",
  tags: [
    "linear cut list optimizer",
    "1D cutting stock",
    "lumber cutting",
    "pipe cut calculator",
    "bar cutting",
    "saw kerf",
    "offcuts",
    "woodworking",
  ],
  relatedTools: [
    "cut-list-optimizer",
    "board-foot-calculator",
    "metal-weight-calculator",
    "unit-converter",
  ],
})
