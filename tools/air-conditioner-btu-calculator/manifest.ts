import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "snowflake",
  tags: [
    "air conditioner BTU calculator",
    "AC size calculator",
    "room cooling capacity",
    "window air conditioner",
    "BTU per hour",
    "kW",
    "HVAC",
  ],
  relatedTools: [
    "area-calculator",
    "electricity-cost-calculator",
    "air-changes-per-hour-calculator",
    "room-lighting-calculator",
  ],
})
