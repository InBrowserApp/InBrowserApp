import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  secondaryCategories: ["math"],
  icon: "ruler",
  tags: [
    "print size calculator",
    "pixels to inches",
    "inches to pixels",
    "pixels to cm",
    "DPI",
    "PPI",
    "photo print",
    "A4",
  ],
  relatedGroups: ["image-dimensions"],
  relatedTools: [
    "image-dpi-changer",
    "image-resizer",
    "aspect-ratio-calculator",
    "image-cropper",
  ],
})
