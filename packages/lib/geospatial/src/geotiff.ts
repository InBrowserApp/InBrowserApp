import { fromBlob, globals } from "geotiff"
import { previewBand } from "./geotiff-band"
import type { GeoTIFF, GeoTIFFImage } from "geotiff"

const photo = globals.photometricInterpretations
const previewEdge = 1400
const colorModels: readonly number[] = [
  photo.RGB,
  photo.Palette,
  photo.YCbCr,
  photo.CMYK,
  photo.CIELab,
]
const photometricOf = (image: GeoTIFFImage) =>
  image.getFileDirectory().getValue("PhotometricInterpretation")

function transformOf(image: GeoTIFFImage, point: boolean) {
  const tags = image.getFileDirectory()
  const matrix = tags.getValue("ModelTransformation")
  const tie = tags.getValue("ModelTiepoint")
  const scale = tags.getValue("ModelPixelScale")
  const shift = point ? -0.5 : 0
  if (matrix?.length === 16) {
    const xx = matrix[0]!
    const xy = matrix[1]!
    const yx = matrix[4]!
    const yy = matrix[5]!
    return {
      xx,
      xy,
      yx,
      yy,
      x0: matrix[3]! + (xx + xy) * shift,
      y0: matrix[7]! + (yx + yy) * shift,
    }
  }
  if (tie && tie.length >= 6 && scale && scale.length >= 2) {
    return {
      xx: scale[0]!,
      xy: 0,
      yx: 0,
      yy: -scale[1]!,
      x0: tie[3]! + (shift - tie[0]!) * scale[0]!,
      y0: tie[4]! - (shift - tie[1]!) * scale[1]!,
    }
  }
  return null
}

function boundsOf(image: GeoTIFFImage, point: boolean): number[] | null {
  const transform = transformOf(image, point)
  if (!transform) return null
  const { x0, y0, xx, xy, yx, yy } = transform
  const width = image.getWidth()
  const height = image.getHeight()
  const corners = [
    [x0, y0],
    [x0 + xx * width, y0 + yx * width],
    [x0 + xy * height, y0 + yy * height],
    [x0 + xx * width + xy * height, y0 + yx * width + yy * height],
  ]
  const xs = corners.map(([x]) => x!)
  const ys = corners.map(([, y]) => y!)
  const bounds = [
    Math.min(...xs),
    Math.min(...ys),
    Math.max(...xs),
    Math.max(...ys),
  ]
  return bounds.every(Number.isFinite) ? bounds : null
}

export function northUpGrid(image: GeoTIFFImage) {
  const keys = image.getGeoKeys()
  if (!keys || !(keys.ProjectedCSTypeGeoKey || keys.GeographicTypeGeoKey))
    return null
  const transform = transformOf(image, keys.GTRasterTypeGeoKey === 2)
  if (!transform) return null
  const { x0, y0, xx, xy, yx, yy } = transform
  const width = image.getWidth()
  const height = image.getHeight()
  if (
    xy !== 0 ||
    yx !== 0 ||
    xx <= 0 ||
    yy >= 0 ||
    ![x0, y0, xx, yy, width, height, x0 + width * xx, y0 + height * yy].every(
      Number.isFinite
    ) ||
    width <= 0 ||
    height <= 0
  )
    return null
  return {
    west: x0,
    north: y0,
    pixelWidth: xx,
    pixelHeight: -yy,
    width,
    height,
  }
}

async function overviewOf(
  tiff: GeoTIFF,
  original: GeoTIFFImage,
  target: number
) {
  let best = original
  let bestSize = Math.max(original.getWidth(), original.getHeight())
  if (bestSize <= target) return best
  let fallback: GeoTIFFImage | undefined
  let fallbackSize = 0
  const count = await tiff.getImageCount()
  for (let index = 1; index < count; index++) {
    const candidate = await tiff.getImage(index)
    const tags = candidate.getFileDirectory()
    const type = tags.getValue("NewSubfileType") ?? 0
    if (type & 4 || (!(type & 1) && tags.getValue("SubfileType") !== 2))
      continue
    if (
      candidate.getSamplesPerPixel() !== original.getSamplesPerPixel() ||
      photometricOf(candidate) !== photometricOf(original)
    )
      continue
    const width = candidate.getWidth()
    const height = candidate.getHeight()
    const expected = (original.getWidth() * height) / original.getHeight()
    if (Math.abs(width - expected) > Math.max(2, expected * 0.01)) continue
    const size = Math.max(width, height)
    if (size >= target && size < bestSize) {
      best = candidate
      bestSize = size
    } else if (size < target && size > fallbackSize) {
      fallback = candidate
      fallbackSize = size
    }
  }
  return best === original ? (fallback ?? original) : best
}

export type RasterDetails = {
  width: number
  height: number
  bands: number
  color: boolean
  crs: string | null
  bounds: number[] | null
  noData: number | null
}

export type RasterPreview = {
  details: RasterDetails
  width: number
  height: number
  pixels: Uint8ClampedArray<ArrayBuffer>
  band: number
}

function detailsOf(image: GeoTIFFImage): RasterDetails {
  const photometric = photometricOf(image)
  const keys = image.getGeoKeys()
  const epsg =
    keys?.ProjectedCSTypeGeoKey ??
    (keys?.GTModelTypeGeoKey !== 1 ? keys?.GeographicTypeGeoKey : undefined)
  return {
    width: image.getWidth(),
    height: image.getHeight(),
    bands: image.getSamplesPerPixel(),
    color:
      photometric !== undefined &&
      colorModels.includes(photometric) &&
      (photometric !== photo.RGB || image.getSampleFormat(0) === 1),
    crs:
      typeof epsg === "number" && epsg > 0 && epsg !== 32767
        ? `EPSG:${epsg}`
        : null,
    bounds: boundsOf(image, keys?.GTRasterTypeGeoKey === 2),
    noData: image.getGDALNoData(),
  }
}

function grayscale(
  samples: ArrayLike<number>,
  noData: number | null,
  invert: boolean,
  mask?: ArrayLike<number>
) {
  const missing =
    samples instanceof Float32Array && noData !== null
      ? Math.fround(noData)
      : noData
  const pixels = new Uint8ClampedArray(samples.length * 4)
  let low = Infinity
  let high = -Infinity
  for (let index = 0; index < samples.length; index++) {
    const value = samples[index]!
    if (mask?.[index] !== 0 && Number.isFinite(value) && value !== missing) {
      low = Math.min(low, value)
      high = Math.max(high, value)
      pixels[index * 4 + 3] = 255
    }
  }
  const range = high - low
  for (let index = 0; index < samples.length; index++) {
    const offset = index * 4
    if (!pixels[offset + 3]) continue
    const shade = range ? ((samples[index]! - low) / range) * 255 : 128
    pixels[offset] =
      pixels[offset + 1] =
      pixels[offset + 2] =
        invert ? 255 - shade : shade
  }
  return pixels
}

export async function inspectRaster(file: Blob) {
  const tiff = await fromBlob(file)
  const image = await tiff.getImage()
  return { tiff, image, details: detailsOf(image) }
}

export async function readRaster(file: Blob, selected?: number) {
  return previewRaster(await inspectRaster(file), selected)
}

export async function previewRaster(
  { tiff, image: original, details }: Awaited<ReturnType<typeof inspectRaster>>,
  selected?: number,
  validityMask?: GeoTIFFImage
): Promise<RasterPreview> {
  const band = selected ?? (details.color ? -1 : 0)
  const image = await overviewOf(tiff, original, previewEdge)
  const imageWidth = image.getWidth()
  const imageHeight = image.getHeight()
  const factor = Math.min(1, previewEdge / Math.max(imageWidth, imageHeight))
  const width = Math.max(1, Math.round(imageWidth * factor))
  const height = Math.max(1, Math.round(imageHeight * factor))
  const size = { width, height, interleave: true as const }
  const photometric = photometricOf(image)

  if (band >= 0) {
    const samples = await previewBand(image, band, width, height)
    const pixels = grayscale(
      samples,
      details.noData,
      photometric === photo.WhiteIsZero && band === 0,
      validityMask && (await previewBand(validityMask, 0, width, height))
    )
    return { details, width, height, band, pixels }
  }

  const rgb = photometric === photo.RGB
  const alpha = rgb
    ? image.getFileDirectory().getValue("ExtraSamples")?.[0]
    : undefined
  const withAlpha = alpha === 1 || alpha === 2
  const colors = rgb
    ? await image.readRasters({
        ...size,
        samples: withAlpha ? [0, 1, 2, 3] : [0, 1, 2],
      })
    : await image.readRGB(size)
  const pixels = new Uint8ClampedArray(width * height * 4)
  const stride = withAlpha ? 4 : 3
  const multiplier = rgb ? 255 / (2 ** image.getBitsPerSample(0) - 1) : 1
  const alphaScale = withAlpha ? 255 / (2 ** image.getBitsPerSample(3) - 1) : 1
  for (let index = 0; index < width * height; index++) {
    const offset = index * stride
    const red = colors[offset]!
    const green = colors[offset + 1]!
    const blue = colors[offset + 2]!
    if (rgb && red === details.noData && green === red && blue === red) continue
    const opacity = withAlpha ? colors[offset + 3]! * alphaScale : 255
    const unpremultiply = alpha === 1 && opacity ? 255 / opacity : 1
    pixels[index * 4] = red * multiplier * unpremultiply
    pixels[index * 4 + 1] = green * multiplier * unpremultiply
    pixels[index * 4 + 2] = blue * multiplier * unpremultiply
    pixels[index * 4 + 3] = opacity
  }
  return { details, width, height, band, pixels }
}
