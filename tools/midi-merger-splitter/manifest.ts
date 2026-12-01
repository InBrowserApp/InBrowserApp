import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "merge",
  tags: ["midi", "merge", "split", "tracks", "channels", "tempo map"],
  relatedGroups: ["midi-playback"],
  relatedTools: ["midi-player", "midi-transposer", "midi-to-sheet-music"],
})
