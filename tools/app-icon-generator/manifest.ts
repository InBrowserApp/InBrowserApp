import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "layout-grid",
  tags: [
    "app",
    "icon",
    "ios",
    "android",
    "xcode",
    "adaptive",
    "launcher",
    "google play",
    "app store",
    "mipmap",
  ],
  relatedGroups: ["app-icon-creation"],
  relatedTools: [
    "png-to-icns-converter",
    "favicon-assets-generator",
    "image-resizer",
  ],
})
