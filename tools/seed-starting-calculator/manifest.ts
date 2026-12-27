import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  icon: "sprout",
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "plant-spacing-calculator",
    "soil-calculator",
    "dli-calculator",
    "printable-monthly-calendar",
  ],
  tags: [
    "seed starting calculator",
    "when to start seeds indoors",
    "last frost date",
    "planting calendar",
    "sowing dates",
    "transplant seedlings",
    "hardening off",
    "seed starting schedule",
  ],
})
