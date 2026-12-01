import { LASWriter } from "@loaders.gl/pointclouds/las/bundled"
import { parseLASMetadata } from "@loaders.gl/pointclouds/las/api"
import { terrainLas } from "@workspace/model-mesh/las-example"
import { describe, expect, it } from "vitest"
import { readHeader } from "./header"
import { thinPointCloud } from "./thin"

function addVlr(
  header: Uint8Array<ArrayBuffer>,
  user: string,
  id: number,
  data: Uint8Array<ArrayBuffer>
) {
  const record = new Uint8Array(54)
  record.set(new TextEncoder().encode(user), 2)
  const view = new DataView(record.buffer)
  view.setUint16(18, id, true)
  view.setUint16(20, data.length, true)
  const file = new DataView(header.buffer)
  file.setUint32(96, header.length + record.length + data.length, true)
  file.setUint32(100, 1, true)
  return [record, data]
}

describe("thinning LAS and LAZ", () => {
  it("keeps every fourth source point across input batches, with correct bounds", async () => {
    const terrain = new Uint8Array(terrainLas())
    const header = terrain.slice(0, 227)
    const records = terrain.subarray(header.length)
    const view = new DataView(header.buffer)
    view.setUint32(107, 12_100 * 5, true)
    view.setUint32(111, 12_100 * 5, true)
    const file = new Blob([header, records, records, records, records, records])
    const progress: number[] = []
    const result = await thinPointCloud(
      file,
      { mode: "stride", step: 4 },
      (percent) => progress.push(percent)
    )
    expect(result.kept).toBe(15_125)
    expect(progress.at(-1)).toBe(100)
    expect(progress.length).toBeGreaterThan(1)
    const bytes = await result.file.arrayBuffer()
    const output = new DataView(bytes)
    expect(output.getUint32(107, true)).toBe(result.kept)
    expect(output.getUint32(111, true)).toBe(result.kept)
    expect(output.getFloat64(179, true)).toBe(53)
    expect(output.getFloat64(187, true)).toBe(-55)
    expect(output.getFloat64(195, true)).toBe(54)
    expect(new Uint8Array(bytes, 227 + (12_100 * 26) / 4, 26)).toEqual(
      records.subarray(0, 26)
    )
  })

  it.each([3, 8] as const)(
    "exports uncompressed source records from LAZ point format %s",
    async (pointDataRecordFormat) => {
      const mesh = {
        topology: "point-list" as const,
        mode: 0 as const,
        schema: parseLASMetadata(terrainLas().slice(0, 227), {}).schema,
        header: { vertexCount: 6 },
        attributes: {
          POSITION: {
            size: 3,
            value: new Float64Array([
              499999.6, 5500000.2, 150.1, 499999.7, 5500000.3, 150.2, 499999.6,
              5500000.2, 150.6, 500000.2, 5500000.2, 150.6, 500000.2, 5500000.2,
              151.1, 500000.3, 5500000.2, 151.2,
            ]),
          },
          intensity: {
            size: 1,
            value: new Uint16Array([12, 34, 56, 78, 90, 191]),
          },
          returnNumber: { size: 1, value: new Uint8Array([1, 2, 3, 2, 2, 1]) },
          numberOfReturns: {
            size: 1,
            value: new Uint8Array([3, 3, 3, 2, 2, 1]),
          },
          COLOR_0: {
            size: 3,
            value: Uint16Array.from(
              { length: 18 },
              (_, index) => 567 + index * 41
            ),
          },
          quality: {
            size: 1,
            value: new Uint16Array([71, 72, 73, 74, 75, 76]),
          },
        },
      }
      const lasOptions = {
        version:
          pointDataRecordFormat === 8 ? ("1.4" as const) : ("1.2" as const),
        pointDataRecordFormat,
        scale: [0.01, 0.01, 0.01] as [number, number, number],
        offset: [500_000, 5_500_000, 150] as [number, number, number],
        colorDepth: 16,
        extraBytes: [{ attribute: "quality" }],
        chunkSize: 2,
      }
      const original = LASWriter.encodeSync(mesh, { las: lasOptions })
      const source = new Blob([
        LASWriter.encodeSync(mesh, { las: { ...lasOptions, format: "laz" } }),
      ])
      const compressed = await readHeader(source)
      expect(compressed.compressed).toBe(true)
      const result = await thinPointCloud(source, { mode: "voxel", size: 0.5 })
      const written = await readHeader(result.file)
      const originalHeader = await readHeader(new Blob([original]))
      expect(written.compressed).toBe(false)
      expect(written.format).toBe(pointDataRecordFormat)
      expect(written.vlrCount).toBe(originalHeader.vlrCount)
      expect(written.points).toBe(4)
      const bytes = new Uint8Array(await result.file.arrayBuffer())
      const records = bytes.subarray(written.pointOffset)
      const originals = new Uint8Array(original).subarray(
        originalHeader.pointOffset
      )
      for (const [index, kept] of [0, 2, 3, 4].entries()) {
        const length = written.recordSize
        expect(records.subarray(index * length, (index + 1) * length)).toEqual(
          originals.subarray(kept * length, (kept + 1) * length)
        )
      }
      if (pointDataRecordFormat === 8) {
        const view = new DataView(bytes.buffer)
        expect(view.getUint32(107, true)).toBe(0)
        expect(view.getBigUint64(247, true)).toBe(4n)
        expect(view.getBigUint64(255 + 8, true)).toBe(2n)
      }
    }
  )

  it("rejects truncated LAS and waveform formats up front", async () => {
    const bytes = terrainLas()
    await expect(
      readHeader(new Blob([bytes.slice(0, 300)]))
    ).rejects.toHaveProperty("kind", "invalid")
    new DataView(bytes).setUint8(104, 4)
    await expect(readHeader(new Blob([bytes]))).rejects.toHaveProperty(
      "kind",
      "unsupported"
    )
  })

  it("keeps decimal coordinates on the correct voxel boundaries", async () => {
    const coordinates = [-31, -30, -29, -20, 9, 10, 19, 20, 29, 30]
    const expected = [-31, -30, -20, 9, 10, 20, 30]
    const file = terrainLas().slice(0, 227 + coordinates.length * 26)
    const view = new DataView(file)
    view.setUint32(107, coordinates.length, true)
    for (const [index, x] of coordinates.entries()) {
      view.setInt32(227 + index * 26, x, true)
      view.setInt32(231 + index * 26, 0, true)
      view.setInt32(235 + index * 26, 0, true)
    }
    const result = await thinPointCloud(new Blob([file]), {
      mode: "voxel",
      size: 0.1,
    })
    const output = new DataView(await result.file.arrayBuffer())
    expect(
      Array.from({ length: result.kept }, (_, index) =>
        output.getInt32(227 + index * 26, true)
      )
    ).toEqual(expected)
  })

  it("clears stale Extra Bytes ranges while keeping types, scale, offset and raw fields", async () => {
    const terrain = new Uint8Array(terrainLas())
    const header = terrain.slice(0, 227)
    const view = new DataView(header.buffer)
    view.setUint16(105, 35, true)
    view.setUint32(107, 2, true)
    const descriptors = new Uint8Array(384)
    descriptors.set([3, 31], 2)
    descriptors.fill(5, 40, 64)
    descriptors.fill(15, 64, 112)
    descriptors.fill(21, 112, 160)
    descriptors.set([0, 7], 194)
    const vlr = addVlr(header, "LASF_Spec", 4, descriptors)
    const extraBytes = Uint8Array.from({ length: 9 }, (_, index) => index + 1)
    const file = new Blob([
      header,
      ...vlr,
      terrain.subarray(227, 253),
      extraBytes,
      terrain.subarray(253, 279),
      extraBytes,
    ])
    const result = await thinPointCloud(file, { mode: "stride", step: 2 })
    const output = new Uint8Array(await result.file.arrayBuffer())
    expect(result.kept).toBe(1)
    const start = 227 + 54
    const expected = descriptors.slice()
    expected[3] = 25
    expected.fill(0, 64, 112)
    expect(output.subarray(start, start + expected.length)).toEqual(expected)
    expect(output.subarray(start + expected.length + 26)).toEqual(extraBytes)
  })

  it("rejects legacy LASzip compatibility metadata before sampling", async () => {
    const terrain = new Uint8Array(terrainLas())
    const header = terrain.slice(0, 227)
    const vlr = addVlr(header, "lascompatible", 22204, new Uint8Array(156))
    const file = new Blob([header, ...vlr, terrain.subarray(227)])
    const progress: number[] = []
    await expect(
      thinPointCloud(file, { mode: "stride", step: 2 }, (value) =>
        progress.push(value)
      )
    ).rejects.toHaveProperty("kind", "compatibility")
    expect(progress).toEqual([])
  })
})
