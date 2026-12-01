import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "audio-lines",
  tags: [
    "audio test signal",
    "tone generator",
    "sine wave",
    "frequency sweep",
    "white noise",
    "speaker test",
    "headphone channel test",
    "WAV",
  ],
  relatedGroups: ["audio-channels"],
  relatedTools: [
    "audio-spectrum-analyzer",
    "stereo-channel-splitter",
    "audio-video-sync-test",
  ],
})
