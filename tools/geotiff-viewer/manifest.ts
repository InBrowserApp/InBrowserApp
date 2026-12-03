import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["geotiff-processing"],
  relatedTools: ["geotiff-cropper", "epsg-coordinate-transformer"],
  category: "geo",
  secondaryCategories: ["image"],
  icon: "image",
  tags: [
    "geotiff",
    "tiff",
    "raster",
    "gis",
    "viewer",
    "png",
    "export",
    "cog",
    "elevation",
    "crs",
  ],
})
