import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "clock3",
  tags: [
    "reverberation time",
    "rt60",
    "sabine",
    "eyring",
    "acoustic treatment",
    "sound decay",
  ],
  relatedGroups: ["room-acoustics"],
  relatedTools: ["room-mode-calculator", "audio-spectrum-analyzer"],
})
