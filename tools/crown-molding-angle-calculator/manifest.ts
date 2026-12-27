import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["3d-cad"],
  icon: "house",
  tags: [
    "crown molding calculator",
    "crown moulding",
    "cornice",
    "compound miter saw",
    "mitre angle",
    "bevel angle",
    "spring angle",
    "inside corner",
    "outside corner",
  ],
  relatedTools: [
    "online-protractor",
    "right-triangle-calculator",
    "board-foot-calculator",
    "roof-pitch-calculator",
  ],
})
