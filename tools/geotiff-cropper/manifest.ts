import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geospatial-file-viewing"],
  relatedTools: ["geotiff-viewer", "epsg-coordinate-transformer"],
  category: "geo",
  secondaryCategories: ["image"],
  icon: "crop",
  tags: ["geotiff", "tiff", "raster", "gis", "crop", "bounds", "extent", "cog"],
})
