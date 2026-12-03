import type { FirmwareChunk } from "./parse"

type AddressRange = { start: number; end: number }
type Region = AddressRange & { kind: "data" | "gap" }
type BinaryExport = AddressRange & {
  size: number
  fillByte: number
  padding: number
}

export function getRegions(chunks: FirmwareChunk[]) {
  const regions: Region[] = []
  for (const { start, bytes } of chunks) {
    const end = start + bytes.length - 1
    const previous = regions.at(-1)
    if (previous && previous.end + 1 === start) {
      previous.end = end
      continue
    }
    if (previous)
      regions.push({ kind: "gap", start: previous.end + 1, end: start - 1 })
    regions.push({ kind: "data", start, end })
  }
  return regions
}

function hexadecimal(text: string, digits: number) {
  const value = text.trim().replace(/^0x/i, "")
  return value.length <= digits && /^[0-9a-f]+$/i.test(value)
    ? Number.parseInt(value, 16)
    : NaN
}

export function addressLabel(value: number) {
  return "0x" + value.toString(16).toUpperCase().padStart(8, "0")
}

export function getExport(
  chunks: FirmwareChunk[],
  from: string,
  to: string,
  fill: string
): BinaryExport | { error: "invalidRange" | "tooLarge" } {
  const start = hexadecimal(from, 8)
  const end = hexadecimal(to, 8)
  const fillByte = hexadecimal(fill, 2)
  const size = end - start + 1
  if (Number.isNaN(size) || size <= 0 || Number.isNaN(fillByte))
    return { error: "invalidRange" }
  if (size > 64 * 1024 * 1024) return { error: "tooLarge" }

  let padding = size
  for (const { start: chunkStart, bytes } of chunks) {
    const first = Math.max(chunkStart, start)
    const last = Math.min(chunkStart + bytes.length - 1, end)
    padding -= Math.max(0, last - first + 1)
  }
  return { start, end, size, fillByte, padding }
}

export function makeBinary(
  chunks: FirmwareChunk[],
  range: AddressRange & { fillByte: number }
) {
  const { start, end, fillByte } = range
  const output = new Uint8Array(end - start + 1).fill(fillByte)
  for (const { start: chunkStart, bytes } of chunks) {
    const first = Math.max(chunkStart, start)
    const last = Math.min(chunkStart + bytes.length - 1, end)
    if (first <= last)
      output.set(
        bytes.subarray(first - chunkStart, last - chunkStart + 1),
        first - start
      )
  }
  return output
}
