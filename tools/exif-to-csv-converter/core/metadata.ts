import { parse } from "exifr"

export type Photo = {
  filename: string
  size: number
  status: "found" | "empty" | "unreadable"
  captured?: string
  make?: string
  model?: string
  lens?: string
  exposure?: number
  aperture?: number
  ISO?: number
  focal?: number
  latitude?: number
  longitude?: number
}

const options = {
  pick: [
    "DateTimeOriginal",
    "Make",
    "Model",
    "LensModel",
    "ExposureTime",
    "FNumber",
    "ISO",
    "SensitivityType",
    "ISOSpeed",
    "StandardOutputSensitivity",
    "RecommendedExposureIndex",
    "FocalLength",
    "GPSLatitudeRef",
    "GPSLatitude",
    "GPSLongitudeRef",
    "GPSLongitude",
  ],
  translateValues: false,
  // Keep the camera's wall time, including dates during local DST gaps.
  reviveValues: false,
  silentErrors: false,
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
}

function numeric(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined
}

function validDms(value: unknown) {
  // exifr normalizes out-of-range minutes and seconds into plausible locations.
  return (
    Array.isArray(value) &&
    value.length === 3 &&
    value.every((part, i) => part >= 0 && (i === 0 || part < 60))
  )
}

function sensitivity(tags: Record<string, unknown>) {
  const iso = numeric(tags.ISO)
  // The legacy 16-bit tag uses 65535 for a value in a longer EXIF 2.3 field.
  if (iso !== undefined && iso !== 65535) return iso
  if (tags.SensitivityType === 1) return numeric(tags.StandardOutputSensitivity)
  if (tags.SensitivityType === 2 || tags.SensitivityType === 4)
    return numeric(tags.RecommendedExposureIndex)
  return numeric(tags.ISOSpeed)
}

async function readTags(
  file: File
): Promise<Record<string, unknown> | undefined> {
  try {
    return await parse(file, options)
  } catch (error) {
    // exifr 7 ignores the HEIC item base offset used by libheif. Its trailing
    // EXIF item has a four-byte TIFF offset followed by the Exif identifier.
    if ((await file.slice(4, 12).text()) !== "ftypheic") throw error
    const tail = await file.slice(-256 * 1024).arrayBuffer()
    const marker = "\x00\x00\x00\x06Exif\x00\x00"
    const data = new TextDecoder("latin1").decode(tail)
    const offset = data.lastIndexOf(marker)
    if (offset < 0) throw error
    const start = offset + marker.length
    const tiff = data.slice(start, start + 4)
    if (tiff !== "MM\x00*" && tiff !== "II*\x00") throw error
    return parse(tail.slice(start), options)
  }
}

export async function readPhoto(file: File): Promise<Photo> {
  const info = { filename: file.name, size: file.size }
  let tags: Record<string, unknown>
  try {
    tags = (await readTags(file)) ?? {}
  } catch {
    return { ...info, status: "unreadable" }
  }

  const latitude = numeric(tags.latitude)
  const longitude = numeric(tags.longitude)
  // Exifr assumes north and east when hemisphere tags are missing.
  const hasGps =
    (tags.GPSLatitudeRef === "N" || tags.GPSLatitudeRef === "S") &&
    (tags.GPSLongitudeRef === "E" || tags.GPSLongitudeRef === "W") &&
    validDms(tags.GPSLatitude) &&
    validDms(tags.GPSLongitude) &&
    latitude !== undefined &&
    Math.abs(latitude) <= 90 &&
    longitude !== undefined &&
    Math.abs(longitude) <= 180

  // EXIF permits spaces in place of unknown date and time digits.
  const date = text(tags.DateTimeOriginal).replace(/   :  :$/, "")
  const fields = {
    captured: /^[0:\s]*$/.test(date)
      ? ""
      : date.replace(/^(\d{4}):(\d{2}):/, "$1-$2-"),
    make: text(tags.Make),
    model: text(tags.Model),
    lens: text(tags.LensModel),
    exposure: numeric(tags.ExposureTime),
    aperture: numeric(tags.FNumber),
    ISO: sensitivity(tags),
    focal: numeric(tags.FocalLength),
    ...(hasGps && { latitude, longitude }),
  }
  const found = Object.values(fields).some(
    (value) => value !== "" && value !== undefined
  )
  return { ...info, ...fields, status: found ? "found" : "empty" }
}
