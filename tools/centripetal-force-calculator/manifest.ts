import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "rotate-cw",
  relatedTools: [
    "force-calculator",
    "acceleration-calculator",
    "kinetic-energy-calculator",
    "unit-converter",
  ],
  tags: [
    "centripetal force",
    "centripetal acceleration",
    "circular motion",
    "angular velocity",
    "tangential speed",
    "rpm",
    "period",
    "physics",
  ],
})
