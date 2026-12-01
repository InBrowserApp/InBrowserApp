import { crc32 } from "@workspace/raster-image/png-chunks"
import { expect, it } from "vitest"
import { applyDpi, readDetails } from "./density"
import { exifDetails, setExifDensity } from "./exif"

function flatten(...parts: Uint8Array[]) {
  const data = new Uint8Array(
    parts.reduce((total, part) => total + part.length, 0)
  )
  let offset = 0
  for (const part of parts) {
    data.set(part, offset)
    offset += part.length
  }
  return data
}

function jpegSegment(marker: number, payload: number[] | Uint8Array) {
  const size = payload.length + 2
  return Uint8Array.from([0xff, marker, size >> 8, size & 255, ...payload])
}

const scan = Uint8Array.of(
  0xff,
  0xda,
  0,
  8,
  1,
  1,
  0,
  0,
  63,
  0,
  0x12,
  0x34,
  0xff,
  0xd9
)
const frame = jpegSegment(0xc2, [8, 0, 120, 0, 180, 1, 1, 0x11, 0])
const sof = Uint8Array.of(0xff, 0xd8)
function jpeg(...segments: Uint8Array[]) {
  return flatten(sof, ...segments, frame, scan).buffer
}

function jfif(unit: number, x: number, y: number) {
  return jpegSegment(0xe0, [
    74,
    70,
    73,
    70,
    0,
    1,
    1,
    unit,
    x >> 8,
    x & 255,
    y >> 8,
    y & 255,
    0,
    0,
  ])
}

const exifPrefix = Uint8Array.of(69, 120, 105, 102, 0, 0)
function app1(exif: Uint8Array) {
  return jpegSegment(0xe1, flatten(exifPrefix, exif))
}

function exif(little = true, unit = 2, orientation = 6) {
  const bytes = new Uint8Array(90)
  const view = new DataView(bytes.buffer)
  view.setUint16(0, little ? 0x4949 : 0x4d4d)
  view.setUint16(2, 42, little)
  view.setUint32(4, 8, little)
  view.setUint16(8, 5, little)
  for (const [index, { tag, type, value }] of [
    { tag: 270, type: 2, value: 0 },
    { tag: 274, type: 3, value: orientation },
    { tag: 282, type: 5, value: 74 },
    { tag: 283, type: 5, value: 82 },
    { tag: 296, type: 3, value: unit },
  ].entries()) {
    const at = 10 + index * 12
    view.setUint16(at, tag, little)
    view.setUint16(at + 2, type, little)
    view.setUint32(at + 4, type === 2 ? 4 : 1, little)
    if (type === 2) bytes.set([65, 66, 67, 0], at + 8)
    else if (type === 3) view.setUint16(at + 8, value, little)
    else view.setUint32(at + 8, value, little)
  }
  view.setUint32(74, 120, little)
  view.setUint32(78, 1, little)
  view.setUint32(82, 72, little)
  view.setUint32(86, 1, little)
  return bytes
}

const pngSignature = Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10)
function chunk(type: string, contents: Uint8Array = new Uint8Array()) {
  const bytes = new Uint8Array(contents.length + 12)
  bytes.set(new TextEncoder().encode(type), 4)
  bytes.set(contents, 8)
  const view = new DataView(bytes.buffer)
  view.setUint32(0, contents.length)
  view.setUint32(bytes.length - 4, crc32(bytes.subarray(4, bytes.length - 4)))
  return bytes
}

const imageHeader = chunk(
  "IHDR",
  Uint8Array.of(0, 0, 0, 180, 0, 0, 0, 120, 8, 6, 0, 0, 0)
)
const picture = chunk("IDAT", Uint8Array.of(1, 2, 3, 4, 5))
const ending = chunk("IEND")
function png(...metadata: Uint8Array[]) {
  return flatten(pngSignature, imageHeader, ...metadata, picture, ending).buffer
}

function phys(x: number, y: number, unit = 1) {
  const bytes = new Uint8Array(9)
  const view = new DataView(bytes.buffer)
  view.setUint32(0, x)
  view.setUint32(4, y)
  view.setUint8(8, unit)
  return chunk("pHYs", bytes)
}

function density(data: ArrayBuffer) {
  return readDetails(data).density
}

async function apply(data: ArrayBuffer, dpi = 300) {
  return applyDpi(data, readDetails(data).type, dpi).arrayBuffer()
}

it("writes JFIF in the original unit-independent JPEG while preserving all image scans", async () => {
  const data = jpeg(jfif(2, 60, 30))
  expect(density(data)).toEqual({ x: 152.4, y: 76.2 })
  const output = await apply(data)
  expect(readDetails(output)).toEqual({
    type: "image/jpeg",
    width: 180,
    height: 120,
    density: { x: 300, y: 300 },
  })
  expect(new Uint8Array(output).slice(-scan.length)).toEqual(scan)
  expect(density(jpeg(jfif(0, 1, 1)))).toBeUndefined()
  expect(density(jpeg(jfif(1, 96, 0)))).toBeUndefined()
  expect(density(jpeg(jfif(1, 0, 96)))).toBeUndefined()
})

it("adds Exif without assuming JFIF color conventions if density metadata is missing", async () => {
  for (const data of [
    jpeg(),
    jpeg(app1(Uint8Array.of(0))),
    jpeg(jpegSegment(0xe0, new Uint8Array(14))),
    jpeg(jpegSegment(0xe1, new Uint8Array(8))),
  ]) {
    expect(density(data)).toBeUndefined()
    const output = await apply(data, 600)
    expect(density(output)).toEqual({ x: 600, y: 600 })
    expect(new Uint8Array(output).subarray(2, 4)).toEqual(
      Uint8Array.of(0xff, 0xe1)
    )
    expect(new Uint8Array(output).slice(-scan.length)).toEqual(scan)
  }
})

it("preserves JPEG Exif and updates both Exif and JFIF density consistently", async () => {
  const originalExif = exif()
  const data = jpeg(jfif(1, 96, 96), app1(originalExif))
  expect(readDetails(data)).toMatchObject({
    width: 120,
    height: 180,
    density: { x: 72, y: 120 },
  })
  const output = await apply(data)
  expect(density(output)).toEqual({ x: 300, y: 300 })
  const bytes = new Uint8Array(output)
  expect(bytes.subarray(13, 18)).toEqual(Uint8Array.of(1, 1, 44, 1, 44))
  expect(bytes.subarray(30, 64)).toEqual(originalExif.subarray(0, 34))
  expect(bytes.slice(-scan.length)).toEqual(scan)
  const big = await apply(jpeg(app1(exif(false, 3, 1))), 72)
  expect(readDetails(big)).toMatchObject({
    width: 180,
    height: 120,
    density: { x: 72, y: 72 },
  })
  expect(new Uint8Array(big)[3]).toBe(0xe1)
})

it("bounds-checks JPEG headers and preserves valid marker fill bytes", async () => {
  expect(() =>
    readDetails(flatten(sof, Uint8Array.of(1, 2, 0, 3)).buffer)
  ).toThrow("marker")
  expect(() =>
    readDetails(flatten(sof, Uint8Array.of(255, 224, 0, 0)).buffer)
  ).toThrow("length")
  expect(() =>
    readDetails(flatten(sof, Uint8Array.of(255, 224, 0, 80)).buffer)
  ).toThrow("length")
  expect(() => readDetails(flatten(sof, scan).buffer)).toThrow("dimensions")
  expect(() =>
    readDetails(flatten(sof, jpegSegment(0xc0, [8]), scan).buffer)
  ).toThrow("dimensions")
  const extraMarker = flatten(Uint8Array.of(255), jfif(1, 72, 72))
  expect(density(await apply(jpeg(extraMarker), 96))).toEqual({ x: 96, y: 96 })
  expect(() => readDetails(flatten(sof, frame).buffer)).toThrow("scan")
  expect(() =>
    readDetails(flatten(sof, frame, scan.subarray(0, 10)).buffer)
  ).toThrow("scan")
  expect(() =>
    readDetails(flatten(sof, frame, Uint8Array.of(255, 218, 0, 2, 42)).buffer)
  ).toThrow("scan")
})

it("updates valid near-capacity Exif segments without growing them past JPEG limits", async () => {
  const long = new Uint8Array(65527)
  long.set(exif())
  const original = jpeg(app1(long))
  const output = await apply(original, 600)
  expect(output.byteLength).toBe(original.byteLength)
  expect(density(output)).toEqual({ x: 600, y: 600 })
  for (const pointer of [42, 54]) {
    const broken = long.slice()
    new DataView(broken.buffer).setUint32(pointer, 2, true)
    await expect(apply(jpeg(app1(broken)))).rejects.toThrow("Exif segment")
  }
  const missing = new Uint8Array(65527)
  missing.set([73, 73, 42, 0, 8])
  await expect(apply(jpeg(app1(missing)))).rejects.toThrow("Exif segment")
})

it("preserves secondary-image offsets in MPF JPEGs with writable resolution", async () => {
  const mpf = jpegSegment(0xe2, [77, 80, 70, 0, 73, 73, 42, 0])
  const secondary = new Uint8Array(jpeg())
  for (const data of [
    jpeg(mpf, flatten(Uint8Array.of(255, 255), app1(exif()))),
    jpeg(jfif(0, 1, 1), mpf, app1(exif(true, 0))),
  ]) {
    const original = flatten(new Uint8Array(data), secondary)
    const output = new Uint8Array(await apply(original.buffer, 450))
    expect(output.length).toBe(original.length)
    expect(output.slice(-secondary.length)).toEqual(secondary)
    expect(density(output.buffer)).toEqual({ x: 450, y: 450 })
  }
  const unsupported = jpeg(mpf)
  expect(() => readDetails(unsupported)).toThrow("no writable print resolution")
  expect(() => applyDpi(unsupported, "image/jpeg", 300)).toThrow(
    "no writable print resolution"
  )
})

it("changes PNG physical density without modifying source picture chunks", async () => {
  const text = chunk("tEXt", new TextEncoder().encode("Comment\x00untouched"))
  const before = png(phys(3780, 3800), text)
  expect(density(before)).toEqual({ x: 96.012, y: 96.52 })
  const output = await apply(before)
  expect(density(output)?.x).toBeCloseTo(300, 2)
  const bytes = new Uint8Array(output)
  expect(bytes.subarray(33, 54)).toEqual(phys(11811, 11811))
  expect(bytes.subarray(54)).toEqual(flatten(text, picture, ending))
  expect(density(png(phys(17, 23, 0)))).toBeUndefined()
  expect(density(png(phys(0, 17)))).toBeUndefined()
  expect(density(png(phys(17, 0)))).toBeUndefined()
  expect(density(png(chunk("pHYs", Uint8Array.of(1))))).toBeUndefined()
})

it("uses PNG Exif as a fallback and preserves trailing bytes or an unknown Exif profile", async () => {
  const exifDensity = png(chunk("eXIf", exif()))
  expect(readDetails(exifDensity)).toMatchObject({
    width: 120,
    height: 180,
    density: { x: 72, y: 120 },
  })
  const changed = await apply(exifDensity)
  expect(density(changed)?.x).toBeCloseTo(300, 2)
  const trailing = Uint8Array.of(255, 0, 12)
  const unknownProfile = chunk("eXIf", Uint8Array.of(91, 88))
  const input = flatten(new Uint8Array(png(unknownProfile)), trailing).buffer
  const output = new Uint8Array(await apply(input, 600))
  expect(output.subarray(54)).toEqual(
    flatten(unknownProfile, picture, ending, trailing)
  )
  expect(density(output.buffer)?.x).toBeCloseTo(600, 2)
  expect(readDetails(png(chunk("eXIf", exif(true, 1)))).density).toBeUndefined()
})

it("rejects unrecognized and malformed PNG structure", () => {
  expect(() => readDetails(Uint8Array.of(1, 2, 3).buffer)).toThrow("format")
  expect(() =>
    readDetails(flatten(pngSignature, chunk("IHDR"), ending).buffer)
  ).toThrow("dimensions")
  expect(() =>
    readDetails(flatten(pngSignature, imageHeader, picture).buffer)
  ).toThrow("end chunk")
  expect(() =>
    readDetails(
      flatten(pngSignature, imageHeader, chunk("IDAT"), ending).buffer
    )
  ).toThrow("image data")
  const broken = new Uint8Array(png())
  new DataView(broken.buffer).setUint32(8, 500)
  expect(() => readDetails(broken.buffer)).toThrow("chunk length")
})

it("retains Exif byte order and repairs missing or unreadable density fields", () => {
  expect(exifDetails(exif(false, 3, 8))).toMatchObject({
    density: { x: 304.8, y: 182.88 },
  })
  const bytes = exif()
  const view = new DataView(bytes.buffer)
  view.setUint16(10 + 2 * 12 + 2, 3, true)
  expect(exifDetails(bytes).density).toBeUndefined()
  expect(exifDetails(setExifDensity(bytes, 150))).toEqual({
    orientation: 6,
    density: { x: 150, y: 150 },
  })
  view.setUint16(10 + 2 * 12 + 2, 5, true)
  view.setUint32(10 + 2 * 12 + 4, 2, true)
  expect(exifDetails(bytes).density).toBeUndefined()
  view.setUint32(10 + 2 * 12 + 4, 1, true)
  for (const offset of [4, 200, 74]) {
    view.setUint32(10 + 2 * 12 + 8, offset, true)
    view.setUint32(78, 0, true)
    expect(exifDetails(bytes).density).toBeUndefined()
  }
  expect(exifDetails(bytes.slice(0, 8))).toEqual({})
  const noTags = Uint8Array.of(73, 73, 42, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0)
  expect(exifDetails(setExifDensity(noTags, 1))).toEqual({
    orientation: undefined,
    density: { x: 1, y: 1 },
  })
  const withoutY = exif()
  new DataView(withoutY.buffer).setUint16(46, 0x0132, true)
  expect(exifDetails(setExifDensity(withoutY, 96))).toEqual({
    orientation: 6,
    density: { x: 96, y: 96 },
  })
  const bigWithOddTail = flatten(exif(false), Uint8Array.of(0))
  expect(exifDetails(setExifDensity(bigWithOddTail, 65535)).density).toEqual({
    x: 65535,
    y: 65535,
  })
})

it("preserves unrecognized Exif directories rather than attempting to rewrite them", () => {
  const invalid = [
    new Uint8Array(3),
    new Uint8Array(8),
    Uint8Array.of(73, 73, 0, 0, 8, 0, 0, 0),
    Uint8Array.of(73, 73, 42, 0, 0, 0, 0, 0),
    Uint8Array.of(73, 73, 42, 0, 8, 0, 0, 0, 5, 0),
  ]
  for (const input of invalid) {
    expect(exifDetails(input)).toEqual({})
    expect(setExifDensity(input, 300)).toBe(input)
  }
})
