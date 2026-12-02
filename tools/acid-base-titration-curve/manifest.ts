import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  icon: "activity",
  relatedGroups: ["chemistry"],
  relatedTools: [
    "chemistry-lab-diagram-maker",
    "solution-concentration-calculator",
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
