import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "games",
  secondaryCategories: ["time", "pdf"],
  icon: "footprints",
  tags: [
    "pace band generator",
    "running pace wristband",
    "marathon pace band",
    "half marathon splits",
    "5K",
    "10K",
    "race pace bracelet",
    "kilometer splits",
    "mile splits",
    "printable PDF",
  ],
  relatedTools: [
    "running-pace-calculator",
    "race-time-predictor",
    "run-walk-pace-calculator",
    "stopwatch",
  ],
})
