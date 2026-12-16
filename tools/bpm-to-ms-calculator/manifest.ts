import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "music",
  secondaryCategories: ["audio"],
  relatedTools: ["bpm-detector", "metronome", "drum-machine"],
  relatedGroups: ["music-practice"],
  icon: "timer",
  tags: [
    "bpm to ms",
    "delay time calculator",
    "beats per minute",
    "tempo",
    "milliseconds per beat",
    "note duration",
    "dotted eighth",
    "triplets",
    "delay pedal",
    "pre-delay",
  ],
})
