import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "science",
  icon: "cog",
  tags: [
    "spur gear calculator",
    "gear module",
    "diametral pitch",
    "pitch diameter",
    "gear outside diameter",
    "gear center distance",
    "involute",
    "gear teeth",
  ],
  relatedTools: [
    "gear-ratio-calculator",
    "belt-length-calculator",
    "unit-converter",
  ],
})
