import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "misc",
  secondaryCategories: ["image", "video"],
  relatedGroups: ["camera-capture"],
  relatedTools: ["webcam-test", "image-cropper"],
  icon: "camera",
  tags: ["camera", "photo", "video", "record", "capture", "selfie"],
})
