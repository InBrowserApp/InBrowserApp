import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: ["image", "resize", "scale", "photo", "export"],
  relatedGroups: ["image-dimensions"],
  relatedTools: ["image-cropper", "image-size-compressor"],
})
