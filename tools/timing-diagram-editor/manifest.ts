import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  secondaryCategories: ["science"],
  icon: "audio-lines",
  tags: [
    "digital timing",
    "waveform",
    "clock",
    "logic signal",
    "WaveJSON",
    "SVG",
  ],
  relatedGroups: ["digital-logic"],
  relatedTools: ["logic-circuit-simulator"],
})
