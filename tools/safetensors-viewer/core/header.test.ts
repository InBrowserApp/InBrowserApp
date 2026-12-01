import { expect, it, vi } from "vitest"
import { createSampleFile } from "../sample"
import { readSafetensorsHeader } from "./header"

function prefix(size: bigint) {
  const bytes = new ArrayBuffer(8)
  new DataView(bytes).setBigUint64(0, size, true)
  return bytes
}

function file(header: unknown, payloadSize = 0) {
  const json = new TextEncoder().encode(JSON.stringify(header) + "    ")
  return new Blob([
    prefix(BigInt(json.length)),
    json,
    new ArrayBuffer(payloadSize),
  ])
}

const scalar = { dtype: "F32", shape: [], data_offsets: [0, 4] }

it("reads only the length prefix and UTF-8 header", async () => {
  const blob = file({ __metadata__: { 作者: "Søren" }, weight: scalar }, 4)
  const slice = vi.spyOn(blob, "slice")
  await expect(readSafetensorsHeader(blob)).resolves.toEqual({
    metadata: { 作者: "Søren" },
    tensors: [{ name: "weight", dtype: "F32", shape: [], start: 0, end: 4 }],
  })
  expect(slice.mock.calls).toEqual([
    [0, 8],
    [8, blob.size - 4],
  ])
})

it("reads the bundled sample and optional or empty tensor declarations", async () => {
  const sample = createSampleFile()
  expect(sample.name).toBe("sample.safetensors")
  const { metadata, tensors } = await readSafetensorsHeader(sample)
  expect(metadata.format).toBe("pt")
  expect(tensors.map(({ dtype, end, start }) => [dtype, end - start])).toEqual([
    ["F16", 32],
    ["F16", 8],
    ["BF16", 8],
    ["F32", 32],
    ["F32", 8],
  ])
  for (const header of [{}, { __metadata__: null }]) {
    await expect(readSafetensorsHeader(file(header))).resolves.toEqual({
      metadata: {},
      tensors: [],
    })
  }
  await expect(
    readSafetensorsHeader(
      file({
        empty: {
          ...scalar,
          dtype: "FUTURE",
          shape: [2, 0],
          data_offsets: [0, 0],
        },
      })
    )
  ).resolves.toMatchObject({ tensors: [{ dtype: "FUTURE", shape: [2, 0] }] })
})

it("orders ranges by storage offset, including zero-byte tensors", async () => {
  const blob = file(
    {
      second: { ...scalar, data_offsets: [4, 8] },
      first: scalar,
      empty: { ...scalar, shape: [0], data_offsets: [0, 0] },
    },
    8
  )
  const { tensors } = await readSafetensorsHeader(blob)
  expect(tensors.map(({ name }) => name)).toEqual(["empty", "first", "second"])
})

it("rejects missing, oversized or truncated headers before reading them", async () => {
  for (const blob of [
    new Blob(),
    new Blob([prefix(1n)]),
    new Blob([prefix(100_000_001n)]),
    new Blob([prefix(1n << 63n)]),
    new Blob([prefix(4n), "{}"]),
  ]) {
    const slice = vi.spyOn(blob, "slice")
    await expect(readSafetensorsHeader(blob)).rejects.toThrow(
      /header length|Truncated header/
    )
    expect(slice.mock.calls.every(([start]) => start === 0)).toBe(true)
  }
})

it("rejects malformed JSON, UTF-8, and incompatible header structures", async () => {
  for (const blob of [
    new Blob([prefix(3n), "{?}"]),
    new Blob([prefix(3n), new Uint8Array([0x7b, 0xff, 0x7d])]),
    file(null),
    file([]),
    file("header"),
    file({ __metadata__: [] }),
    file({ __metadata__: { step: 42 } }),
  ]) {
    await expect(readSafetensorsHeader(blob)).rejects.toBeInstanceOf(Error)
  }
})

it("rejects malformed tensor declarations and ranges", async () => {
  for (const tensor of [
    [],
    { ...scalar, dtype: 4 },
    { ...scalar, dtype: "" },
    { ...scalar, shape: null },
    { ...scalar, shape: [0.5] },
    { ...scalar, shape: [-1] },
    { ...scalar, shape: ["1"] },
    { ...scalar, data_offsets: null },
    { ...scalar, data_offsets: [0] },
    { ...scalar, data_offsets: ["0", 4] },
    { ...scalar, data_offsets: [0, 2 ** 53] },
    { ...scalar, data_offsets: [4, 0] },
    { ...scalar, data_offsets: [1, 4] },
  ]) {
    await expect(
      readSafetensorsHeader(file({ weight: tensor }, 4))
    ).rejects.toThrow(/Invalid tensor/)
  }
  await expect(
    readSafetensorsHeader(file({ first: scalar, second: scalar }, 4))
  ).rejects.toThrow("Invalid tensor ranges")
  await expect(
    readSafetensorsHeader(file({ first: scalar }, 3))
  ).rejects.toThrow("Incomplete tensor payload")
  await expect(
    readSafetensorsHeader(file({ first: scalar }, 5))
  ).rejects.toThrow("Incomplete tensor payload")
})
