import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "math",
  icon: "spool",
  relatedTools: [
    "knitting-gauge-calculator",
    "knitting-crochet-chart-maker",
    "yarn-calculator",
  ],
  tags: [
    "knitting increase calculator",
    "knitting decrease calculator",
    "increase evenly",
    "decrease evenly",
    "stitch spacing",
    "KFB",
    "K2tog",
    "knitting in the round",
  ],
})
