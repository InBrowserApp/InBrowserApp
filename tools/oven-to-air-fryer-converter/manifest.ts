import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  secondaryCategories: ["time"],
  icon: "thermometer",
  relatedTools: [
    "oven-temperature-converter",
    "timer",
    "cooking-time-planner",
    "microwave-time-converter",
  ],
  tags: [
    "oven to air fryer converter",
    "air fryer calculator",
    "air fryer time and temperature",
    "air frying",
    "airfryer",
    "oven cooking time",
    "celsius",
    "fahrenheit",
    "air fryer conversion chart",
  ],
})
