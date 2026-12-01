import { parse } from "exifr"
import { beforeEach, expect, it, vi } from "vitest"
import { photoLocationsGeoJson, readPhotoLocations } from "./locations"

vi.mock("exifr", () => ({ parse: vi.fn() }))
const readGps = vi.mocked(parse)

function gpsLocation(latitude: number, longitude: number) {
  return {
    latitude,
    longitude,
    GPSLatitudeRef: latitude < 0 ? "S" : "N",
    GPSLongitudeRef: longitude < 0 ? "W" : "E",
  }
}

beforeEach(() => readGps.mockReset())

it("exports one point for each photo, including duplicate locations and zero", async () => {
  const names = ["Praça.jpg", "同じ場所.heic", "Origin.png"]
  const files = names.map((name) => new File([], name))
  readGps
    .mockResolvedValueOnce(gpsLocation(-34.6, -58.3667))
    .mockResolvedValueOnce(gpsLocation(-34.6, -58.3667))
    .mockResolvedValueOnce(gpsLocation(0, 0))
  const batch = await readPhotoLocations(files, new AbortController().signal)
  expect(batch).toMatchObject({ noGps: 0, unreadable: 0 })
  expect(batch.photos.map(({ file }) => file)).toEqual(files)
  expect(photoLocationsGeoJson(batch.photos)).toEqual({
    type: "FeatureCollection",
    features: names.map((name, index) => ({
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: index === 2 ? [0, 0] : [-58.3667, -34.6],
      },
      properties: { name },
    })),
  })
})

it("counts missing or invalid GPS data separately from unreadable files", async () => {
  const files = [
    "no-gps.jpg",
    "damaged.jpg",
    "out-of-range.tiff",
    "partial.png",
    "bad-longitude.jpg",
    "missing-latitude-hemisphere.jpg",
    "missing-longitude-hemisphere.jpg",
    "missing-latitude.jpg",
  ].map((name) => new File([], name))
  readGps
    .mockResolvedValueOnce(undefined!)
    .mockRejectedValueOnce(new Error("Invalid image"))
    .mockResolvedValueOnce(gpsLocation(91, 0))
    .mockResolvedValueOnce({ ...gpsLocation(38, 9), longitude: undefined })
    .mockResolvedValueOnce(gpsLocation(38, 190))
    .mockResolvedValueOnce({ ...gpsLocation(38, 9), GPSLatitudeRef: undefined })
    .mockResolvedValueOnce({
      ...gpsLocation(38, 9),
      GPSLongitudeRef: undefined,
    })
    .mockResolvedValueOnce({ ...gpsLocation(38, 9), latitude: undefined })
  const batch = await readPhotoLocations(files, new AbortController().signal)
  expect(batch).toEqual({ photos: [], noGps: 7, unreadable: 1 })
})

it("stops reading after a different batch is chosen", async () => {
  const request = new AbortController()
  const files = [new File([], "first.jpg"), new File([], "second.jpg")]
  readGps.mockImplementationOnce(async () => {
    request.abort()
    return gpsLocation(0, 0)
  })
  await expect(readPhotoLocations(files, request.signal)).rejects.toMatchObject(
    { name: "AbortError" }
  )
  expect(readGps).toHaveBeenCalledExactlyOnceWith(
    files[0],
    expect.objectContaining({ translateValues: false, silentErrors: false })
  )
})
