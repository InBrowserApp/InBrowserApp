import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "layout-grid",
  tags: [
    "sprite",
    "spritesheet",
    "atlas",
    "png",
    "pack",
    "split",
    "grid",
    "game",
  ],
  relatedGroups: ["image-dimensions"],
  relatedTools: [
    "transparent-image-trimmer",
    "animation-frame-extractor",
    "image-combiner",
  ],
})
