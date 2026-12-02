import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "diagram",
  icon: "flask-conical",
  relatedGroups: ["chemistry"],
  relatedTools: ["chemical-structure-editor", "chemical-equation-editor"],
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
