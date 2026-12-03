import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "save",
  tags: [
    "img",
    "ima",
    "floppy disk",
    "diskette",
    "disk image",
    "fat12",
    "fat16",
    "extract",
  ],
  relatedTools: ["iso-viewer", "bin-cue-viewer", "archive-viewer"],
})
