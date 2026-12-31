import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "finance",
  secondaryCategories: ["time"],
  icon: "chart-gantt",
  tags: [
    "stock vesting calculator",
    "vesting schedule",
    "RSU vesting",
    "stock options",
    "equity grant",
    "one year cliff",
    "vested shares",
    "monthly vesting",
    "quarterly vesting",
  ],
  relatedTools: [
    "job-offer-comparison-calculator",
    "equity-dilution-calculator",
    "stock-profit-calculator",
    "payday-calendar-generator",
  ],
})
