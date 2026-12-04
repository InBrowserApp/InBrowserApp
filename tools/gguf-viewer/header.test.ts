// @vitest-environment node

import { readFileSync } from "node:fs"
import { describe, expect, it, vi } from "vitest"
import { readGgufHeader } from "./header"

const sample = readFileSync(
  new URL("./assets/tiny-example.gguf", import.meta.url)
)

function fixture({
  little = true,
  arraySize = 0,
  tensorOffset = 0n,
}: {
  little?: boolean
  arraySize?: number
  tensorOffset?: bigint
}) {
  const data = new Uint8Array(arraySize * 4 + 160)
  const view = new DataView(data.buffer)
  let offset = 4
  function u32(value: number) {
    view.setUint32(offset, value, little)
    offset += 4
  }
  function u64(value: bigint) {
    view.setBigUint64(offset, value, little)
    offset += 8
  }
  function text(value: string) {
    const bytes = new TextEncoder().encode(value)
    u64(BigInt(bytes.length))
    data.set(bytes, offset)
    offset += bytes.length
  }

  data.set([71, 71, 85, 70])
  u32(3)
  u64(1n)
  u64(arraySize ? 1n : 0n)
  if (arraySize) {
    text("tokenizer.scores")
    u32(9)
    u32(5)
    u64(BigInt(arraySize))
    offset += arraySize * 4
  }
  text("weight")
  u32(1)
  u64(1n)
  u32(0)
  u64(tensorOffset)
  return new Blob([data])
}

describe("GGUF header", () => {
  it("reads a GGUFWriter example with metadata and tensor types", async () => {
    const result = await readGgufHeader(new Blob([new Uint8Array(sample)]))
    expect(result).toMatchObject({
      name: "Tiny GGUF Example",
      architecture: "llama",
      version: 3,
      little: true,
      fileType: "F16",
      elements: 6544n,
    })
    expect(result.tensors).toHaveLength(27)
    expect(result.tensors.at(0)).toEqual({
      name: "token_embd.weight",
      shape: [16n, 12n],
      type: "F16",
    })
  })

  it("reads big-endian v3 and legacy little-endian v2 tensor headers", async () => {
    const result = await readGgufHeader(fixture({ little: false }))
    const v2 = new Uint8Array(sample)
    v2[4] = 2
    expect(result).toMatchObject({
      little: false,
      tensors: [{ name: "weight", shape: [1n], type: "F32" }],
    })
    await expect(readGgufHeader(new Blob([v2]))).resolves.toMatchObject({
      version: 2,
      little: true,
    })
  })

  it("skips large fixed-width metadata arrays after sampling them", async () => {
    const file = fixture({ arraySize: 200_000 })
    const slice = vi.spyOn(file, "slice")
    const result = await readGgufHeader(file)
    expect(result.metadata.at(0)).toEqual({
      key: "tokenizer.scores",
      type: "ARRAY",
      value: { preview: [0, 0, 0, 0, 0, 0], count: 200_000, itemType: "INT32" },
    })
    expect(result.tensors).toHaveLength(1)
    expect(slice).toHaveBeenCalledTimes(2)
    expect(
      slice.mock.calls.every(
        ([start, end]) => Number(end) - Number(start) <= 65_536
      )
    ).toBe(true)
  })

  it("rejects a truncated header and a tensor offset beyond the file", async () => {
    await expect(
      readGgufHeader(new Blob([new Uint8Array(sample.subarray(0, 96))]))
    ).rejects.toThrow("Invalid GGUF length or count")
    await expect(
      readGgufHeader(fixture({ tensorOffset: 4096n }))
    ).rejects.toThrow("tensor offset")
  })
})
