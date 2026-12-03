import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "activity",
  relatedGroups: ["chemical-solutions"],
  relatedTools: [
    "solution-concentration-calculator",
    "chemistry-lab-diagram-maker",
  ],
  tags: [
    "chemistry",
    "acid base titration",
    "pH curve",
    "equivalence point",
    "titrant",
    "weak acid",
    "buffer",
  ],
})
