import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "file-image",
  tags: ["image", "png", "icns", "macos", "mac", "icon", "retina", "converter"],
  relatedGroups: ["app-icon-creation"],
  relatedTools: ["image-to-ico", "image-resizer", "transparent-image-trimmer"],
})
