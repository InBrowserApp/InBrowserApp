import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "activity",
  tags: [
    "fourier series",
    "waveform synthesizer",
    "harmonic spectrum",
    "additive synthesis",
    "oscillator",
  ],
  relatedTools: [
    "audio-spectrum-analyzer",
    "audio-test-signal-generator",
    "audio-pitch-analyzer",
  ],
})
