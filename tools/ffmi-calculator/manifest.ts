import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "scale",
  tags: [
    "FFMI calculator",
    "fat-free mass index",
    "normalized FFMI",
    "fat mass index",
    "body composition",
    "fat-free mass",
  ],
  relatedTools: [
    "body-fat-calculator",
    "bmi-calculator",
    "bmr-calculator",
    "waist-to-height-ratio-calculator",
  ],
})
