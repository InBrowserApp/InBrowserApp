import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  icon: "list-music",
  tags: [
    "abc",
    "notation",
    "abc music",
    "sheet music",
    "tunebook",
    "abcjs",
    "abc viewer",
  ],
  relatedGroups: ["abc-notation"],
  relatedTools: [
    "abc-notation-to-midi-converter",
    "abc-notation-to-image-converter",
  ],
})
