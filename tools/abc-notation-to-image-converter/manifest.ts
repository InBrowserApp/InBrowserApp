import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["music"],
  icon: "file-image",
  tags: [
    "abc",
    "abc notation",
    "abc to image",
    "abc to png",
    "abc to svg",
    "sheet music",
    "tune book",
  ],
  relatedGroups: ["abc-notation"],
  relatedTools: ["abc-notation-previewer", "abc-notation-to-midi-converter"],
})
