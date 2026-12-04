import { describe, expect, it } from "vitest"
import { readTextureHeader } from "./header"

function dxt1() {
  const bytes = new ArrayBuffer(144)
  const header = new DataView(bytes)
  header.setUint32(0, 0x20534444, true)
  header.setUint32(4, 124, true)
  header.setUint32(12, 3, true)
  header.setUint32(16, 5, true)
  header.setUint32(76, 32, true)
  header.setUint32(80, 4, true)
  new Uint8Array(bytes, 84, 4).set(new TextEncoder().encode("DXT1"))
  return bytes
}

function ktx2() {
  const bytes = new ArrayBuffer(156)
  const header = new DataView(bytes)
  new Uint8Array(bytes).set([
    0xab, 0x4b, 0x54, 0x58, 0x20, 0x32, 0x30, 0xbb, 0x0d, 0x0a, 0x1a, 0x0a,
  ])
  header.setUint32(12, 43, true)
  header.setUint32(20, 3, true)
  header.setUint32(24, 2, true)
  header.setUint32(36, 1, true)
  header.setUint32(48, 104, true)
  header.setUint32(52, 28, true)
  return bytes
}

describe("texture headers", () => {
  it("checks that a non-block-aligned DDS contains every block", () => {
    const bytes = dxt1()
    expect(readTextureHeader(bytes, 1024)).toMatchObject({
      format: "DDS",
      encoding: "DXT1",
      width: 5,
      height: 3,
      flipX: false,
      flipY: true,
    })
    expect(() => readTextureHeader(bytes.slice(0, 143), 1024)).toThrow(
      "invalid"
    )
    expect(() => readTextureHeader(bytes, 4)).toThrow("tooLarge")
  })

  it("reads KTX2 orientation and premultiplied alpha from the file", () => {
    const bytes = ktx2()
    const view = new DataView(bytes)
    expect(readTextureHeader(bytes, 1024)).toMatchObject({
      format: "KTX2",
      encoding: "RGBA8",
      flipX: false,
      flipY: true,
      premultiplied: false,
    })
    view.setUint8(119, 1)
    view.setUint32(56, 132, true)
    view.setUint32(60, 24, true)
    view.setUint32(132, 18, true)
    new Uint8Array(bytes, 136).set(
      new TextEncoder().encode("KTXorientation\0lu\0")
    )
    expect(readTextureHeader(bytes, 1024)).toMatchObject({
      flipX: true,
      flipY: false,
      premultiplied: true,
    })
  })

  it("tells unsupported textures apart from unreadable files", () => {
    const bytes = ktx2()
    const view = new DataView(bytes)
    view.setUint32(36, 6, true)
    expect(() => readTextureHeader(bytes, 1024)).toThrow("unsupported")
    view.setUint32(36, 1, true)
    view.setUint32(52, 1000, true)
    expect(() => readTextureHeader(bytes, 1024)).toThrow("invalid")
  })
})
