import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "zap",
  relatedGroups: ["analog-circuits"],
  relatedTools: [
    "ohms-law-calculator",
    "voltage-divider-calculator",
    "power-factor-calculator",
  ],
  tags: [
    "transformer turns ratio calculator",
    "transformer voltage calculator",
    "primary winding",
    "secondary voltage",
    "step up transformer",
    "step down transformer",
    "ideal transformer",
    "AC voltage",
  ],
})
