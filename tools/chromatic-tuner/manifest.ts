import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "audio-lines",
  tags: [
    "tuner",
    "chromatic",
    "guitar tuner",
    "ukulele tuner",
    "pitch",
    "cents",
    "A440",
  ],
  relatedGroups: ["music-practice"],
  relatedTools: ["metronome", "microphone-test"],
})
