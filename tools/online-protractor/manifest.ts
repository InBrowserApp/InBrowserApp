import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  secondaryCategories: ["math"],
  icon: "triangle-right",
  relatedTools: [
    "online-ruler",
    "dynamic-geometry",
    "floor-plan-measurement",
    "image-cropper",
  ],
  tags: [
    "online protractor",
    "angle finder",
    "measure angle in image",
    "photo angle",
    "degrees",
    "geometry",
    "angle measurement",
  ],
})
