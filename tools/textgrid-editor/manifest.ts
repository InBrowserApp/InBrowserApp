import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "audio-lines",
  relatedGroups: ["speech-annotation"],
  relatedTools: ["audio-pitch-analyzer", "ipa-keyboard"],
  tags: [
    "textgrid",
    "praat",
    "speech annotation",
    "phonetics",
    "audio waveform",
    "interval tier",
    "point tier",
  ],
})
