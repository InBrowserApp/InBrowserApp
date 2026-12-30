import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "globe",
  tags: [
    "gravitational force",
    "Newton's law of universal gravitation",
    "gravity",
    "inverse square law",
    "two masses",
    "gravitational acceleration",
  ],
  relatedTools: [
    "force-calculator",
    "free-fall-calculator",
    "centripetal-force-calculator",
    "acceleration-calculator",
  ],
})
