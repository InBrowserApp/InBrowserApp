import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  relatedGroups: ["numeric-calculations"],
  relatedTools: ["fraction-calculator", "unit-converter"],
  icon: "hash",
  tags: [
    "significant figures",
    "sig figs",
    "significant digits",
    "scientific notation",
    "rounding",
    "measurement precision",
  ],
})
