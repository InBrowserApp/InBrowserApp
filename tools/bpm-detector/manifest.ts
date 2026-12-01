import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  secondaryCategories: ["music"],
  icon: "activity",
  tags: ["audio", "bpm", "tempo", "beat", "rhythm", "music", "song", "dj"],
  relatedGroups: ["music-practice"],
  relatedTools: ["metronome", "audio-spectrum-analyzer"],
})
