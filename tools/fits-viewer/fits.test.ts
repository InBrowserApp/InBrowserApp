// @vitest-environment node
import { describe, expect, it } from "vitest"
import { openFits, readPlane } from "./fits"

function header(lines: string[]) {
  const cards = [...lines, "END"].map((line) => line.padEnd(80)).join("")
  return cards.padEnd(Math.ceil(cards.length / 2880) * 2880)
}

function pad(payload: ArrayBuffer) {
  return new Blob([payload, new Uint8Array(2880 - payload.byteLength)])
}

describe("FITS image reading", () => {
  it("selects cube planes and keeps FITS coordinates, scaling, and undefined pixels", async () => {
    const payload = new ArrayBuffer(16)
    const pixels = new DataView(payload)
    ;[0, 1, 2, 3, -32768, -2, 4, 8].forEach((value, index) =>
      pixels.setInt16(index * 2, value)
    )
    const table = header([
      "XTENSION= 'BINTABLE'",
      "BITPIX  = 8",
      "NAXIS   = 2",
      "NAXIS1  = 2",
      "NAXIS2  = 1",
      "PCOUNT  = 0",
      "GCOUNT  = 1",
      "EXTNAME = 'A/B''C' / literal",
    ])
    const file = new Blob([
      header([
        "SIMPLE  = T",
        "BITPIX  = 16",
        "NAXIS   = 3",
        "NAXIS1  = 2",
        "NAXIS2  = 2",
        "NAXIS3  = 2",
        "BSCALE  = 2D+0",
        "BZERO   = 10",
        "BLANK   = -32768",
      ]),
      pad(payload),
      table,
      pad(new ArrayBuffer(2)),
    ])
    const [primary, extension] = await openFits(file)
    expect(extension?.info).toMatchObject({
      name: "A/B'C",
      kind: "BINTABLE",
      previewable: false,
    })
    expect((await readPlane(file, primary!, 0)).values).toEqual(
      new Float64Array([14, 16, 10, 12])
    )
    const frame = await readPlane(file, primary!, 1)
    expect(frame.values).toEqual(new Float64Array([18, 26, NaN, 6]))
    expect(frame.full).toEqual([6, 26])
    await expect(readPlane(file, primary!, 2)).rejects.toThrow(
      "Unknown FITS image plane"
    )
  })

  it("applies the unsigned Int64 offset before converting pixels to floats", async () => {
    const payload = new ArrayBuffer(24)
    const pixels = new DataView(payload)
    for (let i = 0; i < 3; i++)
      pixels.setBigInt64(i * 8, -(2n ** 63n) + BigInt(i))
    const file = new Blob([
      header([
        "SIMPLE  = T",
        "BITPIX  = 64",
        "NAXIS   = 2",
        "NAXIS1  = 3",
        "NAXIS2  = 1",
        "BZERO   = 9223372036854775808",
      ]),
      pad(payload),
    ])
    const [unit] = await openFits(file)
    expect((await readPlane(file, unit!, 0)).values).toEqual(
      new Float64Array([0, 1, 2])
    )
  })

  it("rejects a FITS image whose pixels are truncated", async () => {
    const file = new Blob([
      header([
        "SIMPLE  = T",
        "BITPIX  = 16",
        "NAXIS   = 2",
        "NAXIS1  = 200",
        "NAXIS2  = 200",
      ]),
    ])
    await expect(openFits(file)).rejects.toThrow("FITS data is incomplete")
  })
})
