import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "file-music",
  tags: [
    "abc",
    "abc notation",
    "abc to midi",
    "sheet music",
    "midi converter",
    "tune book",
  ],
  relatedGroups: ["abc-notation"],
  relatedTools: ["abc-notation-previewer", "midi-player"],
})
