import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["diagram"],
  icon: "columns-2",
  tags: [
    "scientific figure",
    "figure panels",
    "panel labels",
    "scale bar",
    "image calibration",
    "microscopy image",
  ],
  relatedGroups: ["image-composition"],
  relatedTools: [
    "image-combiner",
    "photo-contact-sheet-generator",
    "image-cropper",
    "floor-plan-measurement",
  ],
})
