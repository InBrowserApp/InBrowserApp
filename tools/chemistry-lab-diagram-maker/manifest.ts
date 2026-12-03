import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  secondaryCategories: ["diagram"],
  icon: "flask-conical",
  relatedTools: [
    "acid-base-titration-curve",
    "chemical-equation-editor",
    "chemical-structure-editor",
  ],
  tags: [
    "chemistry",
    "lab diagram",
    "laboratory apparatus",
    "glassware",
    "filtration",
    "titration",
    "SVG",
  ],
})
