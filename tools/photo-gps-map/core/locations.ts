import type { FeatureCollection, Point } from "geojson"

type PhotoLocation = {
  name: string
  coordinates: [longitude: number, latitude: number]
  file?: File
}

type PhotoBatch = { photos: PhotoLocation[]; noGps: number; unreadable: number }

type ExifGps = {
  GPSLatitudeRef?: string
  GPSLongitudeRef?: string
  latitude?: number
  longitude?: number
}

const gpsOptions = {
  pick: ["GPSLatitudeRef", "GPSLatitude", "GPSLongitudeRef", "GPSLongitude"],
  translateValues: false,
  silentErrors: false,
}

async function readPhotoLocations(
  files: readonly File[],
  signal: AbortSignal
): Promise<PhotoBatch> {
  const { parse } = await import("exifr")
  const batch: PhotoBatch = { photos: [], noGps: 0, unreadable: 0 }
  for (const file of files) {
    signal.throwIfAborted()
    try {
      const {
        GPSLatitudeRef,
        GPSLongitudeRef,
        latitude = NaN,
        longitude = NaN,
      } = ((await parse(file, gpsOptions)) as ExifGps | undefined) ?? {}
      // Exifr assumes north/east when hemisphere tags are missing.
      if (
        (GPSLatitudeRef === "N" || GPSLatitudeRef === "S") &&
        (GPSLongitudeRef === "E" || GPSLongitudeRef === "W") &&
        Math.abs(latitude) <= 90 &&
        Math.abs(longitude) <= 180
      ) {
        batch.photos.push({
          name: file.name,
          coordinates: [longitude, latitude],
          file,
        })
      } else {
        batch.noGps++
      }
    } catch {
      batch.unreadable++
    }
  }
  return batch
}

function photoLocationsGeoJson(
  photos: readonly PhotoLocation[]
): FeatureCollection<Point, { name: string }> {
  return {
    type: "FeatureCollection",
    features: photos.map(({ name, coordinates }) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates },
      properties: { name },
    })),
  }
}

export { photoLocationsGeoJson, readPhotoLocations }
export type { PhotoBatch }
