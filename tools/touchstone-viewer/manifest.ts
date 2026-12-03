import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "chart-spline",
  tags: [
    "touchstone",
    "s1p",
    "s2p",
    "s parameter",
    "smith chart",
    "vna",
    "rf",
    "frequency response",
  ],
  relatedGroups: ["frequency-analysis"],
  relatedTools: ["audio-spectrum-analyzer", "fourier-waveform-synthesizer"],
})
