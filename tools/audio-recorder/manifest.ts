import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "mic",
  tags: ["audio", "recorder", "microphone", "voice", "recording", "sound"],
  relatedGroups: ["audio-recording"],
  relatedTools: [
    "microphone-test",
    "audio-trimmer-merger",
    "audio-noise-reduction",
  ],
})
