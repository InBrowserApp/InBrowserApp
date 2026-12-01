import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "list-music",
  tags: [
    "midi",
    "midi player",
    "soundfont",
    "general midi",
    "playback",
    "music",
  ],
  relatedGroups: ["midi-playback"],
  relatedTools: ["midi-to-wav-converter", "midi-transposer"],
})
