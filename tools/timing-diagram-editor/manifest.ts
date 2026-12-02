import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "audio-lines",
  tags: [
    "digital timing",
    "waveform",
    "clock",
    "logic signal",
    "WaveJSON",
    "SVG",
  ],
  relatedGroups: ["electronics-design"],
  relatedTools: ["logic-circuit-simulator"],
})
