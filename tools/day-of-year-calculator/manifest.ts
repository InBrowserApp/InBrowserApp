import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  icon: "calendar-days",
  relatedGroups: ["date-calculations"],
  relatedTools: [
    "iso-week-number-calculator",
    "date-age-calculator",
    "business-days-calculator",
  ],
  tags: [
    "day of year",
    "day number",
    "DOY",
    "ordinal date",
    "YYYY-DDD",
    "leap year",
    "days left in year",
    "ISO 8601",
  ],
})
