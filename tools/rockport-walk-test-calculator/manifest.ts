import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  secondaryCategories: ["games"],
  icon: "footprints",
  relatedTools: [
    "cooper-test-calculator",
    "heart-rate-zone-calculator",
    "running-pace-calculator",
    "stopwatch",
  ],
  tags: [
    "Rockport walk test",
    "Rockport fitness walking test",
    "one mile walk",
    "1 mile walk test",
    "VO2 max calculator",
    "VO₂ max",
    "aerobic fitness",
    "walking",
    "heart rate",
  ],
})
