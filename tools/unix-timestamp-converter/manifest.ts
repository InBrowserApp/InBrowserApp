import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  secondaryCategories: ["developer"],
  relatedGroups: ["time-conversion"],
  relatedTools: ["time-zone-converter", "time-diff-calculator"],
  icon: "binary",
  tags: [
    "unix",
    "timestamp",
    "epoch",
    "time",
    "date",
    "converter",
    "seconds",
    "milliseconds",
    "nanoseconds",
  ],
})
