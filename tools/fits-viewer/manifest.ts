import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "telescope",
  tags: ["fits", "fit", "fts", "astronomy", "fits header", "hdu", "grayscale"],
  relatedTools: ["hdf5-viewer", "netcdf-classic-viewer"],
})
