import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["games", "pdf"],
  icon: "dumbbell",
  tags: [
    "printable workout log",
    "strength training",
    "gym log",
    "sets and reps",
    "weight lifting",
    "exercise tracker",
    "workout sheet",
    "training journal",
  ],
  relatedTools: [
    "barbell-plate-calculator",
    "one-rep-max-calculator",
    "interval-timer",
    "printable-weekly-schedule",
  ],
})
