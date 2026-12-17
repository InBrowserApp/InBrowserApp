import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "file-pen-line",
  relatedTools: [
    "image-redactor",
    "image-cropper",
    "screenshot-stitcher",
    "annotate-pdf",
  ],
  tags: [
    "image annotator",
    "annotate image",
    "screenshot markup",
    "add arrows to image",
    "draw on photos",
    "numbered steps",
    "add text to image",
  ],
})
