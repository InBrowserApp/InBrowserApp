import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geotiff-processing"],
  relatedTools: ["geotiff-viewer", "epsg-coordinate-transformer"],
  category: "geo",
  secondaryCategories: ["image"],
  icon: "crop",
  tags: ["geotiff", "tiff", "raster", "gis", "crop", "bounds", "extent", "cog"],
})
