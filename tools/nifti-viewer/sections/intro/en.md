## Open a NIfTI volume

Choose **Open NIfTI file** or drop a `.nii` or `.nii.gz` file onto the viewer. It reads single three-dimensional NIfTI-1 and NIfTI-2 volumes locally in your browser. Choose **Try the brain example** to explore a reduced-resolution MNI152 brain template. [MNI152 demo source](https://github.com/niivue/niivue-demo-images)

## Browse slices in three directions

Use **Slice view** to show all three planes or focus on one. **Axial** shows cross-sections from bottom to top, **Coronal** from back to front, and **Sagittal** from left to right. Drag a slider or click the image to move the crosshair. You can also focus a slider and use the arrow keys. If the file leaves anatomical orientation unspecified, the viewer shows numeric axes.

## Read dimensions and voxel spacing

**Dimensions** gives the voxel count along each axis in file order. **Voxel spacing** gives the distance between adjacent voxel centers on those same axes, in the unit defined in the header. Spacing can differ across axes. The displayed anatomical planes use the file's spatial transform, so their slice counts can follow a different axis order. [NIfTI header reference](https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields/nifti1fields_pages/pixdim.html/view.html)
