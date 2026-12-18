import { photoSize } from "./core/photo-size"
import { detectImage } from "./core/detect"
import { readChunkType } from "./png-chunks"

export type LoadedImageSource = Readonly<{
  cleanup?: () => void
  height: number
  image: CanvasImageSource
  width: number
}>

export async function loadImageSource(file: File): Promise<LoadedImageSource> {
  if ("createImageBitmap" in globalThis) {
    try {
      const bitmap = await createImageBitmap(file)

      if (!bitmap.width || !bitmap.height) {
        bitmap.close()
        throw new Error("INVALID_IMAGE")
      }

      return {
        cleanup: () => {
          bitmap.close()
        },
        height: bitmap.height,
        image: bitmap,
        width: bitmap.width,
      }
    } catch {
      // Fall back to HTMLImageElement for formats not handled by ImageBitmap.
    }
  }

  const objectUrl = URL.createObjectURL(file)

  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image()

      element.onload = () => {
        if (!element.naturalWidth || !element.naturalHeight) {
          reject(new Error("INVALID_IMAGE"))
          return
        }

        resolve(element)
      }
      element.onerror = () => {
        reject(new Error("INVALID_IMAGE"))
      }
      element.src = objectUrl
    })

    return {
      cleanup: () => {
        URL.revokeObjectURL(objectUrl)
      },
      height: image.naturalHeight || image.height,
      image,
      width: image.naturalWidth || image.width,
    }
  } catch (error) {
    URL.revokeObjectURL(objectUrl)
    throw error
  }
}

export async function loadStillPhotoSource(
  file: File,
  formats: readonly ("JPEG" | "PNG" | "WEBP" | "AVIF")[] = [
    "JPEG",
    "PNG",
    "WEBP",
  ],
  acceptsSize?: (size: { width: number; height: number }) => boolean
): Promise<LoadedImageSource> {
  const data = await file.arrayBuffer()
  const bytes = new Uint8Array(data)
  const image = detectImage(bytes)
  const animatedWebp =
    image.format === "WEBP" &&
    bytes.length >= 21 &&
    readChunkType(new DataView(data), 12) === "VP8X" &&
    (bytes[20]! & 2) !== 0

  if (
    !formats.some((format) => format === image.format) ||
    image.poster ||
    animatedWebp
  ) {
    throw new Error("Unsupported source format")
  }

  if (acceptsSize && !acceptsSize(photoSize(data, image.format)))
    throw new Error("Image too large")
  return loadImageSource(file)
}

export function canvasBlob(
  canvas: HTMLCanvasElement,
  type: "image/jpeg" | "image/webp" | "image/png",
  quality: number
) {
  return new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, type, quality)
  })
}
