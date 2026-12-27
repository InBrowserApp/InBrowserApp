import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "science",
  icon: "cog",
  tags: [
    "belt length calculator",
    "pulley center distance",
    "timing belt",
    "V-belt",
    "pitch diameter",
    "wrap angle",
    "belt drive",
  ],
  relatedTools: ["gear-ratio-calculator", "unit-converter", "ratio-calculator"],
})
