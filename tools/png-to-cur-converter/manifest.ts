import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "mouse-pointer-click",
  tags: [
    "png",
    "cur",
    "cursor",
    "mouse",
    "pointer",
    "windows",
    "hotspot",
    "converter",
  ],
  relatedTools: [
    "image-to-ico",
    "transparent-image-trimmer",
    "image-background-remover",
  ],
})
