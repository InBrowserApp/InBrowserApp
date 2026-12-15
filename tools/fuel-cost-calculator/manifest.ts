import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["pricing-calculations", "unit-conversion"],
  relatedTools: [
    "bill-splitter",
    "unit-converter",
    "electricity-cost-calculator",
    "unit-price-calculator",
  ],
  icon: "fuel",
  tags: [
    "fuel cost",
    "gas cost",
    "road trip",
    "gasoline",
    "petrol",
    "diesel",
    "fuel economy",
    "mpg",
    "cost per mile",
  ],
})
