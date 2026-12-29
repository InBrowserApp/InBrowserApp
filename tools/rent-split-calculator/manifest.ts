import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  icon: "house",
  tags: [
    "rent split calculator",
    "split rent by room size",
    "roommates",
    "couples",
    "shared apartment",
    "bedroom area",
    "rent per person",
  ],
  relatedTools: [
    "bill-splitter",
    "prorated-rent-calculator",
    "rent-affordability-calculator",
    "room-layout-planner",
  ],
})
