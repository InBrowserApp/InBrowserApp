import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "calendar-clock",
  relatedGroups: ["interest-calculations"],
  relatedTools: [
    "npv-calculator",
    "irr-calculator",
    "break-even-calculator",
    "solar-panel-calculator",
  ],
  tags: [
    "payback period calculator",
    "discounted payback",
    "investment recovery",
    "capital budgeting",
    "cash flow",
    "payback time",
    "equipment savings",
  ],
})
