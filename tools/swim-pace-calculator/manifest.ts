import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  secondaryCategories: ["games"],
  relatedGroups: ["time-calculations"],
  icon: "waves-ladder",
  tags: [
    "swim pace calculator",
    "swimming splits",
    "pace per 100m",
    "100 yards",
    "pool lengths",
    "SCY",
    "SCM",
    "LCM",
    "triathlon swim",
  ],
  relatedTools: [
    "stopwatch",
    "interval-timer",
    "running-pace-calculator",
    "fit-viewer",
  ],
})
