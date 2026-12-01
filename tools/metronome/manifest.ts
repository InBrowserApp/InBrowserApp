import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "music",
  tags: ["metronome", "tap tempo", "bpm", "beat", "rhythm", "practice"],
  relatedGroups: ["music-practice"],
  relatedTools: ["bpm-detector", "chromatic-tuner"],
})
