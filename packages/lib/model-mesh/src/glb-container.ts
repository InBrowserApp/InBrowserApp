export const align4 = (length: number) => Math.ceil(length / 4) * 4

function header(...words: number[]) {
  const output = new DataView(new ArrayBuffer(words.length * 4))
  words.forEach((word, index) => output.setUint32(index * 4, word, true))
  return output
}

export function makeGlb(
  document: object,
  contents: BlobPart[],
  length: number
) {
  const json = new TextEncoder().encode(JSON.stringify(document))
  const paddedJson = align4(json.length)
  const paddedBinary = align4(length)
  const size = 20 + paddedJson + (length ? 8 + paddedBinary : 0)
  if (size > 0xffffffff) throw new Error("GLB exceeds the container size limit")

  const parts: BlobPart[] = [
    header(0x46546c67, 2, size, paddedJson, 0x4e4f534a),
    json,
    " ".repeat(paddedJson - json.length),
  ]
  if (length) {
    return new Blob(
      parts.concat(
        header(paddedBinary, 0x004e4942),
        contents,
        new Uint8Array(paddedBinary - length)
      ),
      { type: "model/gltf-binary" }
    )
  }
  return new Blob(parts, { type: "model/gltf-binary" })
}

export function readGlb(data: ArrayBuffer) {
  const view = new DataView(data)
  if (
    data.byteLength < 20 ||
    view.getUint32(0, true) !== 0x46546c67 ||
    view.getUint32(4, true) !== 2 ||
    view.getUint32(8, true) !== data.byteLength ||
    view.getUint32(16, true) !== 0x4e4f534a
  )
    throw new Error("Invalid GLB header")
  const jsonLength = view.getUint32(12, true)
  const binaryHeader = 20 + jsonLength
  if (jsonLength % 4 || binaryHeader > data.byteLength)
    throw new Error("Invalid GLB JSON chunk")
  const document: unknown = JSON.parse(
    new TextDecoder().decode(new Uint8Array(data, 20, jsonLength))
  )
  if (binaryHeader === data.byteLength)
    return { document, binary: new Uint8Array(), extraChunks: false }
  if (binaryHeader + 8 > data.byteLength)
    throw new Error("Incomplete GLB chunk")
  const binaryLength = view.getUint32(binaryHeader, true)
  const binaryStart = binaryHeader + 8
  if (binaryLength % 4 || binaryStart + binaryLength > data.byteLength)
    throw new Error("Invalid GLB BIN chunk")
  if (view.getUint32(binaryHeader + 4, true) !== 0x004e4942)
    return { document, binary: new Uint8Array(), extraChunks: true }
  return {
    document,
    binary: new Uint8Array(data, binaryStart, binaryLength),
    extraChunks: binaryStart + binaryLength < data.byteLength,
  }
}
