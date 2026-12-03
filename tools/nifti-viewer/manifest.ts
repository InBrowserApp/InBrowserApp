import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "scan-line",
  tags: [
    "nifti",
    "nii",
    "nii.gz",
    "mri",
    "neuroimaging",
    "volume",
    "voxel",
    "axial",
  ],
  relatedGroups: ["medical-image-inspection"],
  relatedTools: ["dicom-viewer", "fits-viewer"],
})
