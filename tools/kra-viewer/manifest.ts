import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "file-image",
  tags: ["kra", "krita", "image", "viewer", "mergedimage", "png", "composite"],
  relatedTools: ["psd-viewer", "image-viewer", "archive-viewer"],
})
