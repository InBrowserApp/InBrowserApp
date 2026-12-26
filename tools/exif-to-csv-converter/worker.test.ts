import { parse } from "exifr"
import { afterEach, expect, test, vi } from "vitest"
import { readPhoto } from "./core/metadata"
import "./worker"

vi.mock("exifr", () => ({ parse: vi.fn() }))
const read = vi.mocked(parse)
afterEach(() => {
  read.mockReset()
  vi.restoreAllMocks()
})

test("keeps selection order and camera time even across missing tags, duplicate names and failures", async () => {
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  const tagged = new File(["12345"], "example.jpg")
  const blank = new File([], "example.jpg")
  read
    .mockResolvedValueOnce(undefined!)
    .mockRejectedValueOnce(new Error("Invalid file"))
    .mockResolvedValueOnce({
      Make: " Nikon ",
      Model: "Z 6",
      LensModel: "50mm",
      ISO: 100,
      FNumber: 2.8,
      FocalLength: 50,
      ExposureTime: 0.004,
      DateTimeOriginal: "2025:03:09 02:30:00",
    })
  await self.onmessage!(
    new MessageEvent("message", {
      data: [blank, new File([], "bad.jpg"), tagged],
    })
  )
  expect(read).toHaveBeenLastCalledWith(
    tagged,
    expect.objectContaining({
      reviveValues: false,
      translateValues: false,
      silentErrors: false,
    })
  )
  expect(post.mock.calls[0]![0]).toMatchObject([
    { filename: blank.name, size: 0, status: "empty", captured: "" },
    { filename: "bad.jpg", status: "unreadable" },
    {
      filename: tagged.name,
      size: 5,
      status: "found",
      captured: "2025-03-09 02:30:00",
      make: "Nikon",
      model: "Z 6",
      lens: "50mm",
      exposure: 0.004,
      aperture: 2.8,
      ISO: 100,
      focal: 50,
    },
  ])
})

test("retains zero and signed coordinates only with both valid hemispheres and finite values", async () => {
  const file = new File([], "map.jpg")
  const gps = {
    GPSLatitude: [0, 0, 0],
    GPSLongitude: [77, 0, 0],
    latitude: 0,
    longitude: -77,
    GPSLatitudeRef: "N",
    GPSLongitudeRef: "W",
  }
  for (const valid of [
    gps,
    {
      GPSLatitude: [20, 7.5, 0],
      GPSLongitude: [70, 0, 0],
      latitude: -20.125,
      longitude: 70,
      GPSLatitudeRef: "S",
      GPSLongitudeRef: "E",
    },
  ]) {
    read.mockResolvedValueOnce(valid)
    expect(await readPhoto(file)).toMatchObject({
      status: "found",
      latitude: valid.latitude,
      longitude: valid.longitude,
    })
  }
  for (const changes of [
    { GPSLatitudeRef: "" },
    { GPSLongitudeRef: "" },
    { GPSLatitude: [33, 75, 0] },
    { GPSLongitude: [67, 15, 90] },
    { latitude: NaN },
    { latitude: 91 },
    { longitude: 181 },
    { longitude: null },
  ]) {
    read.mockResolvedValueOnce({ ...gps, ...changes })
    const result = await readPhoto(file)
    expect(result.status).toBe("empty")
    expect(result).not.toHaveProperty("latitude")
    expect(result).not.toHaveProperty("longitude")
  }
})

test("retries a libheif EXIF item at the TIFF header without treating every broken HEIC as empty", async () => {
  read
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce({ Make: "Nikon" })
    .mockRejectedValueOnce(new Error())
    .mockRejectedValueOnce(new Error())
  const file = new File(
    ["....ftypheic\x00\x00\x00\x06Exif\x00\x00MM\x00*"],
    "sample.HEIC"
  )
  expect(await readPhoto(file)).toMatchObject({
    make: "Nikon",
    status: "found",
  })
  expect(new Uint8Array(read.mock.calls[1]![0] as ArrayBuffer)).toEqual(
    new Uint8Array([77, 77, 0, 42])
  )
  for (const content of [
    "....ftypheic",
    "....ftypheic\x00\x00\x00\x06Exif\x00\x00not TIFF",
  ]) {
    expect((await readPhoto(new File([content], "test.heic"))).status).toBe(
      "unreadable"
    )
  }
})

test("uses the camera's designated sensitivity field and never exports an overflow marker", async () => {
  const file = new File([], "studio.jpg")
  for (const [tags, expected] of [
    [
      { ISO: 65535, SensitivityType: 1, StandardOutputSensitivity: 81920 },
      81920,
    ],
    [
      { ISO: 65535, SensitivityType: 2, RecommendedExposureIndex: 128000 },
      128000,
    ],
    [
      { ISO: 65535, SensitivityType: 4, RecommendedExposureIndex: 102400 },
      102400,
    ],
    [{ ISOSpeed: 204800 }, 204800],
    [{ ISO: 65535 }, undefined],
  ] as const) {
    read.mockResolvedValueOnce(tags)
    expect((await readPhoto(file)).ISO).toBe(expected)
  }
})

test("leaves unknown camera dates blank without losing partial dates", async () => {
  const file = new File([], "undated.jpg")
  for (const DateTimeOriginal of [
    "    :  :     :  :  ",
    "0000:00:00 00:00:00",
  ]) {
    read.mockResolvedValueOnce({ DateTimeOriginal })
    expect(await readPhoto(file)).toMatchObject({
      captured: "",
      status: "empty",
    })
  }
  read.mockResolvedValueOnce({ DateTimeOriginal: "2023:12:31   :  :  " })
  expect((await readPhoto(file)).captured).toBe("2023-12-31")
})
