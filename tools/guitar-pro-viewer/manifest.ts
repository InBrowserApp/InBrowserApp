import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "file-music",
  tags: [
    "guitar pro",
    "tablature",
    "guitar tabs",
    "gp3",
    "gp4",
    "gp5",
    "gpx",
    "gp",
    "sheet music",
    "playback",
  ],
  relatedTools: ["guitar-tab-editor", "guitar-chord-finder", "musicxml-viewer"],
})
