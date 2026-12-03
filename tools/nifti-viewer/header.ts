import { isNIFTI1, NIFTI1, NIFTI2, readHeader } from "nifti-reader-js"

const units: Partial<Record<number, string>> = { 1: "m", 2: "mm", 3: "µm" }

async function headerBytes(file: Blob) {
  const gzip = new Uint8Array(await file.slice(0, 2).arrayBuffer())
  if (gzip[0] !== 0x1f || gzip[1] !== 0x8b)
    return file.slice(0, NIFTI2.MAGIC_COOKIE).arrayBuffer()
  const reader = file
    .stream()
    .pipeThrough(new DecompressionStream("gzip"))
    .getReader()
  const prefix = new Uint8Array(NIFTI2.MAGIC_COOKIE)
  let size = 0
  try {
    while (size < prefix.length) {
      const { value, done } = await reader.read()
      if (done) break
      const chunk = value.subarray(0, prefix.length - size)
      prefix.set(chunk, size)
      size += chunk.length
    }
  } finally {
    await reader.cancel().catch(() => undefined)
  }
  return prefix.buffer.slice(0, size)
}

export async function readVolumeInfo(file: Blob) {
  const prefix = await headerBytes(file)
  const size = isNIFTI1(prefix)
    ? NIFTI1.STANDARD_HEADER_SIZE
    : NIFTI2.MAGIC_COOKIE
  const header = readHeader(prefix.slice(0, size))
  const rank = header.dims[0]!
  const dimensions = header.dims.slice(1, 4)
  const voxelCount = dimensions.reduce(
    (count, dimension) => count * dimension,
    1
  )
  if (!Number.isSafeInteger(voxelCount) || dimensions.some((size) => size < 1))
    throw new Error("Invalid NIfTI dimensions")
  const spacing = header.pixDims.slice(1, 4)
  const orientation = header.qform_code > 0 || header.sform_code > 0
  const affine = !orientation
    ? spacing
        .map((step, axis) =>
          [0, 1, 2, 3].map((column) =>
            column === axis ? (Number.isFinite(step) && step > 0 ? step : 1) : 0
          )
        )
        .concat([[0, 0, 0, 1]])
    : header.qform_code > header.sform_code
      ? // The reader normalizes quaternions affected by floating-point roundoff.
        header.getQformMat()
      : undefined
  return {
    dimensions,
    spacing,
    units: units[header.xyzt_units & 7],
    volume:
      rank >= 3 &&
      rank <= 7 &&
      header.dims.slice(4, rank + 1).every((size) => size === 1),
    orientation,
    affine,
    voxelCount,
  }
}

export type VolumeInfo = Awaited<ReturnType<typeof readVolumeInfo>>
