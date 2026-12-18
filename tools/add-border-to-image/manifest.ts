import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "image",
  relatedGroups: ["image-dimensions"],
  relatedTools: [
    "image-cropper",
    "image-resizer",
    "transparent-image-trimmer",
    "circle-image-cropper",
  ],
  tags: [
    "add border to image",
    "white photo border",
    "image padding",
    "transparent margin",
    "make image square without cropping",
    "extend canvas",
  ],
})
