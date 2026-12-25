import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "audio",
  icon: "audio-lines",
  relatedGroups: ["audio-file-preparation"],
  relatedTools: [
    "audio-trimmer-merger",
    "audio-recorder",
    "audio-spectrogram",
    "audio-converter",
  ],
  tags: [
    "audio waveform generator",
    "sound wave image",
    "waveform PNG",
    "audio to SVG",
    "soundwave art",
    "voice memo",
    "podcast waveform",
  ],
})
