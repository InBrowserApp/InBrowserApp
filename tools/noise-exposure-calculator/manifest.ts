import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["science"],
  icon: "ear",
  tags: [
    "noise exposure calculator",
    "daily noise dose",
    "occupational noise",
    "time-weighted average",
    "TWA",
    "NIOSH",
    "dBA",
    "3 dB exchange rate",
    "hearing protection",
  ],
  relatedTools: [
    "decibel-calculator",
    "speaker-spl-calculator",
    "audio-level-converter",
  ],
})
