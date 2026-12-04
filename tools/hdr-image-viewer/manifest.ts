import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "image",
  tags: [
    "exr",
    "openexr",
    "hdr",
    "radiance",
    "rgbe",
    "exposure",
    "image viewer",
    "environment map",
  ],
  relatedTools: ["image-viewer", "image-histogram", "exif-viewer"],
})
