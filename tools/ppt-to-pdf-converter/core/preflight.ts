import { inspectLegacyPresentation } from "@workspace/libreoffice/inspect-ppt"
import { rasterImage } from "./images"
import { ConversionError, failure } from "./errors"

export function preflight(bytes: ArrayBuffer) {
  try {
    const { pages, images } = inspectLegacyPresentation(bytes)
    return {
      pages,
      images: images.flatMap(({ type, bytes }) => {
        const raster = rasterImage(type, bytes)
        return raster ? [raster] : []
      }),
    }
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message === "protected" || error.message === "unsupported")
    )
      throw new ConversionError(error.message)
    throw failure(error)
  }
}
