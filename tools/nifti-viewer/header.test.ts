// @vitest-environment node
import { gzipSync } from "node:zlib"
import { describe, expect, it } from "vitest"
import { readVolumeInfo } from "./header"

function nifti2({ frames = 1, oriented = false } = {}) {
  const bytes = new Uint8Array(544)
  const view = new DataView(bytes.buffer)
  view.setInt32(0, 540, true)
  bytes.set([110, 43, 50, 0, 13, 10, 26, 10], 4)
  view.setInt16(12, 2, true)
  view.setInt16(14, 8, true)
  const dimensions = [frames > 1 ? 4 : 3, 15, 18, 21, frames, 1, 1, 1]
  dimensions.forEach((size, i) =>
    view.setBigInt64(16 + i * 8, BigInt(size), true)
  )
  const spacing = [-1, 150, 220, 310, 1, 1, 1, 1]
  spacing.forEach((step, i) => view.setFloat64(104 + i * 8, step, true))
  view.setBigInt64(168, 544n, true)
  // Deliberately leave srow values present in both variants.
  view.setInt32(348, oriented ? 2 : 0, true)
  view.setFloat64(416, -310, true)
  view.setFloat64(432, 150, true)
  view.setFloat64(472, 220, true)
  view.setInt32(500, 3 | 8, true)
  return bytes
}

describe("NIfTI volume headers", () => {
  it("reads compressed NIfTI-2 spacing in file order and respects declared units", async () => {
    const file = new Blob([
      new Uint8Array(gzipSync(nifti2({ oriented: true }))),
    ])
    expect(await readVolumeInfo(file)).toMatchObject({
      dimensions: [15, 18, 21],
      spacing: [150, 220, 310],
      units: "µm",
      orientation: true,
      volume: true,
    })
  })

  it("uses file axes when both spatial transform codes are unset", async () => {
    const file = new Blob([nifti2()])
    expect(await readVolumeInfo(file)).toMatchObject({
      orientation: false,
      affine: [
        [150, 0, 0, 0],
        [0, 220, 0, 0],
        [0, 0, 310, 0],
        [0, 0, 0, 1],
      ],
    })
  })

  it("distinguishes a multi-volume time series from a single three-dimensional volume", async () => {
    expect(
      await readVolumeInfo(new Blob([nifti2({ frames: 2 })]))
    ).toMatchObject({
      volume: false,
    })
  })
})
