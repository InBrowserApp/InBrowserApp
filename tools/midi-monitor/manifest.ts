import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "piano",
  tags: [
    "midi",
    "web midi",
    "midi tester",
    "keyboard",
    "piano",
    "controller",
    "velocity",
    "pitch bend",
    "clock",
  ],
  relatedGroups: ["midi-playback"],
  relatedTools: ["midi-player", "midi-transposer"],
})
