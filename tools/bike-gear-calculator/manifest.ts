import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "bike",
  tags: [
    "bike gear calculator",
    "bicycle gear ratio",
    "cycling cadence",
    "gear inches",
    "development",
    "rollout",
    "chainring",
    "cassette",
    "sprocket",
    "bike speed",
  ],
  relatedTools: [
    "gear-ratio-calculator",
    "speed-distance-time-calculator",
    "heart-rate-zone-calculator",
    "fit-viewer",
  ],
})
