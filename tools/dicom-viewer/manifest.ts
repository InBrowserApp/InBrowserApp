import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "scan-line",
  tags: [
    "dicom",
    "dcm",
    "medical imaging",
    "ct",
    "mri",
    "slice",
    "window level",
    "metadata",
    "viewer",
    "offline",
  ],
  relatedGroups: ["medical-image-inspection"],
  relatedTools: ["image-viewer"],
})
