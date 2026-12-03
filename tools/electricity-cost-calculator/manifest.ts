import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["unit-conversion"],
  icon: "zap",
  tags: [
    "electricity",
    "energy cost",
    "kWh",
    "watt",
    "appliance",
    "electricity bill",
  ],
})
