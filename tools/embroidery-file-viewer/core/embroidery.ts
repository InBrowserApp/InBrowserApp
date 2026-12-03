import { pecPalette } from "./pec-palette"

type Point = [x: number, y: number]
type ThreadStep = {
  color: string | undefined
  paths: Point[][]
}

export type Embroidery = {
  threads: ThreadStep[]
  stitches: number
  bounds: { left: number; top: number; width: number; height: number }
}
type Command = "stitch" | "move" | "change"
type ReadStitches = (
  record: (command: Command, dx: number, dy: number) => void
) => void

const decoder = new TextDecoder()
const dstHeaderSize = 512
const pecHeaderSize = 512

function rgb(bytes: Uint8Array) {
  return (
    "#" +
    Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("")
  )
}

function getDesign(
  colors: (string | undefined)[],
  read: ReadStitches
): Embroidery {
  const threads: ThreadStep[] = [{ color: colors[0], paths: [] }]
  let step = threads[0]!
  let path: Point[] | undefined
  let x = 0
  let y = 0
  let stitches = 0
  let left = Infinity
  let top = Infinity
  let right = -Infinity
  let bottom = -Infinity

  read((command, dx, dy) => {
    x += dx
    y += dy
    if (command !== "stitch") {
      path = undefined
      if (command === "change") {
        step = { color: colors[threads.length], paths: [] }
        threads.push(step)
      }
      return
    }
    if (!path) {
      path = []
      step.paths.push(path)
    }
    path.push([x, y])
    stitches++
    left = Math.min(left, x)
    top = Math.min(top, y)
    right = Math.max(right, x)
    bottom = Math.max(bottom, y)
  })

  if (!stitches) throw new Error("No stitches")
  return {
    threads: threads.filter(({ paths }) => paths.length > 0),
    stitches,
    bounds: { left, top, width: right - left, height: bottom - top },
  }
}

function dstDelta(byte: number, positive: number, negative: number) {
  return ((byte >> positive) & 1) - ((byte >> negative) & 1)
}

function readDst(bytes: Uint8Array) {
  const header = decoder.decode(bytes.subarray(0, dstHeaderSize))
  const colors = Array.from(
    header.matchAll(/(?:^|[\r\n])TC:\s*(#[\da-f]{6})(?=\s*,)/gi),
    ([, color]) => color?.toLowerCase()
  )

  return getDesign(colors, (record) => {
    let sequinMode = false
    let pos = dstHeaderSize
    for (; pos + 2 < bytes.length; pos += 3) {
      const a = bytes[pos]!
      const b = bytes[pos + 1]!
      const c = bytes[pos + 2]!
      if ((c & 0xf3) === 0xf3) return
      if ((c & 3) !== 3) throw new Error("Invalid DST stitch record")

      const dx =
        dstDelta(a, 0, 1) +
        3 * dstDelta(b, 0, 1) +
        9 * dstDelta(a, 2, 3) +
        27 * dstDelta(b, 2, 3) +
        81 * dstDelta(c, 2, 3)
      const dy =
        dstDelta(a, 6, 7) +
        3 * dstDelta(b, 6, 7) +
        9 * dstDelta(a, 4, 5) +
        27 * dstDelta(b, 4, 5) +
        81 * dstDelta(c, 4, 5)

      switch (c & 0xc0) {
        case 0xc0:
          record("change", dx, dy)
          break
        case 0x40:
          sequinMode = !sequinMode
          record("move", dx, dy)
          break
        case 0x80:
          record(sequinMode ? "stitch" : "move", dx, dy)
          break
        default:
          record("stitch", dx, dy)
      }
    }
    if (pos !== bytes.length) throw new Error("Truncated DST stitch record")
  })
}

// PES stores a Brother PEC stitch stream, with optional custom threads in newer PES headers.
// Layouts follow the pyembroidery reference readers (MIT, see ../LICENSE.pyembroidery).
function readPesThreads(bytes: Uint8Array, version: string) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  let offset = 16
  function skipString() {
    offset += 1 + view.getUint8(offset)
  }

  if (
    !["0050", "0055", "0056", "0060", "0070", "0080", "0090", "0100"].includes(
      version
    )
  )
    return []
  for (let index = 0; index < 5; index++) skipString()

  if (version === "0090" || version === "0100") {
    offset += 14
    skipString()
    offset += version === "0090" ? 30 : 38
  } else {
    offset += version.startsWith("005") ? 24 : version === "0080" ? 38 : 36
  }
  skipString()
  offset += version >= "0090" ? 34 : version === "0080" ? 26 : 24

  if (
    view.getUint16(offset, true) ||
    view.getUint16(offset + 2, true) ||
    view.getUint16(offset + 4, true)
  )
    return []

  const count = view.getUint16(offset + 6, true)
  offset += 8
  const colors = []
  for (let index = 0; index < count; index++) {
    skipString()
    colors.push(rgb(bytes.subarray(offset, offset + 3)))
    offset += 8
    skipString()
    skipString()
    skipString()
  }
  if (offset > bytes.length) throw new Error("Truncated PES thread table")
  return colors
}

function readPes(bytes: Uint8Array, version: string) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const pec = view.getUint32(8, true)
  const block = pec + pecHeaderSize
  if (
    pec < 12 ||
    block + 16 >= bytes.length ||
    decoder.decode(bytes.subarray(pec, pec + 3)) !== "LA:"
  )
    throw new Error("Invalid PES PEC header")

  const length =
    view.getUint16(block + 2, true) + (view.getUint8(block + 4) << 16)
  const end = block + length
  if (length <= 16 || end > bytes.length)
    throw new Error("Invalid PEC stitch block length")

  let custom: string[]
  try {
    custom = readPesThreads(bytes.subarray(0, pec), version)
  } catch (error) {
    if (!(error instanceof RangeError)) throw error
    // The stitch stream and standard palette remain usable without an optional PES header table.
    custom = []
  }
  const changes = bytes[pec + 48]!
  const palette =
    changes === 0xff ? [] : bytes.slice(pec + 49, pec + 50 + changes)
  const mapped = new Map<number, string | undefined>()
  let colorIndex = 0
  const colors = Array.from(palette, (code, index) => {
    if (custom.length >= palette.length) return custom[index]
    const paletteIndex = code % pecPalette.length
    if (!mapped.has(paletteIndex)) {
      mapped.set(paletteIndex, custom[colorIndex++] ?? pecPalette[paletteIndex])
    }
    return mapped.get(paletteIndex)
  })

  return getDesign(colors, (record) => {
    let offset = block + 16
    function axis() {
      if (offset >= end) throw new Error("Truncated PEC coordinate")
      const first = bytes[offset++]!
      if (!(first & 0x80)) return { delta: (first << 25) >> 25, moving: false }
      if (offset >= end) throw new Error("Truncated PEC coordinate")
      const value = ((first & 0x0f) << 8) | bytes[offset++]!
      return { delta: (value << 20) >> 20, moving: Boolean(first & 0x30) }
    }

    while (offset < end) {
      const first = bytes[offset]!
      if (first === 0xff) return
      if (first === 0xfe && bytes[offset + 1] === 0xb0) {
        if (offset + 2 >= end) throw new Error("Truncated PEC color change")
        offset += 3
        record("change", 0, 0)
      } else {
        const x = axis()
        const y = axis()
        record(x.moving || y.moving ? "move" : "stitch", x.delta, y.delta)
      }
    }
    throw new Error("Missing PEC end command")
  })
}

export function readEmbroidery(buffer: ArrayBuffer): Embroidery {
  const bytes = new Uint8Array(buffer)
  const signature = decoder.decode(bytes.subarray(0, 8))
  if (/^#PES\d{4}$/.test(signature)) return readPes(bytes, signature.slice(4))
  if (signature.startsWith("LA:") && bytes.length > dstHeaderSize)
    return readDst(bytes)
  throw new Error("Unsupported embroidery format")
}
