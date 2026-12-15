import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "device",
  relatedGroups: ["display-tests"],
  relatedTools: ["screen-size-ppi-calculator", "unit-converter"],
  icon: "ruler",
  tags: [
    "online ruler",
    "actual size ruler",
    "screen ruler",
    "virtual ruler",
    "centimeter",
    "millimeter",
    "inches",
    "card calibration",
  ],
})
