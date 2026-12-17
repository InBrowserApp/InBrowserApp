import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "diagram",
  secondaryCategories: ["image"],
  icon: "presentation",
  relatedTools: [
    "image-annotator",
    "online-notepad",
    "graph-paper-generator",
    "pixel-art-editor",
  ],
  tags: [
    "online whiteboard",
    "drawing board",
    "online drawing pad",
    "virtual whiteboard",
    "sketch pad",
    "freehand drawing",
    "digital whiteboard",
    "classroom",
  ],
})
