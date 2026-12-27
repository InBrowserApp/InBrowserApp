import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "disc",
  tags: [
    "roll length calculator",
    "roll diameter",
    "roll thickness",
    "core diameter",
    "paper roll",
    "film roll",
    "tape length",
    "web thickness",
    "winding",
  ],
  relatedTools: [
    "paper-weight-calculator",
    "wallpaper-calculator",
    "remaining-filament-calculator",
    "unit-converter",
  ],
})
