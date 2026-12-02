import { expect, test } from "vitest"
import { decodeNfo } from "./encoding"

function wideBytes(text: string, littleEndian: boolean, bom: boolean) {
  const start = bom ? 2 : 0
  const bytes = new Uint8Array(start + text.length * 2)
  const view = new DataView(bytes.buffer)
  if (bom) view.setUint16(0, 0xfeff, littleEndian)
  for (let index = 0; index < text.length; index++) {
    view.setUint16(start + index * 2, text.charCodeAt(index), littleEndian)
  }
  return bytes
}

test("decodes CP437 art without reflowing spaces, tabs or line breaks", () => {
  const bytes = Uint8Array.from([
    0xda, 0xc4, 0xbf, 13, 10, 9, 0xb3, 0x82, 0xb3, 13, 10, 0xc0, 0xc4, 0xd9, 26,
  ])
  expect(decodeNfo(bytes, "auto")).toEqual({
    encoding: "cp437",
    text: "┌─┐\r\n\t│é│\r\n└─┘",
  })
})

test("offers explicit DOS glyph decoding for ASCII-range graphic characters", () => {
  const bytes = Uint8Array.from([1, 32, 0x7f, 0x1f])
  expect(decodeNfo(bytes, "cp437")).toEqual({ encoding: "cp437", text: "☺ ⌂▼" })
})

test.each([
  ["UTF-16 LE BOM", true, true, "utf-16le"],
  ["UTF-16 BE BOM", false, true, "utf-16be"],
  ["UTF-16 LE XML", true, false, "utf-16le"],
  ["UTF-16 BE XML", false, false, "utf-16be"],
] as const)("detects %s", (_name, littleEndian, bom, encoding) => {
  const text = '<?xml version="1.0"?><Report>資料</Report>'
  expect(decodeNfo(wideBytes(text, littleEndian, bom), "auto")).toEqual({
    encoding,
    text,
  })
})

test("handles UTF-8 and preserves literal markup", () => {
  const text = "  Hello — 資料   \n<script>alert(1)</script>"
  const bytes = new TextEncoder().encode("\uFEFF" + text)
  expect(decodeNfo(bytes, "auto")).toEqual({ encoding: "utf-8", text })
})

test("allows manual UTF-16 and preserves a valid empty result", () => {
  expect(decodeNfo(wideBytes("Text", true, false), "utf-16le")).toEqual({
    encoding: "utf-16le",
    text: "Text",
  })
  expect(decodeNfo(new Uint8Array(), "auto")).toEqual({
    encoding: "utf-8",
    text: "",
  })
})

test("recognizes DOS artwork and an EOF marker in BOM-less ASCII-range bytes", () => {
  expect(decodeNfo(Uint8Array.from([3, 32, 127, 26]), "auto")).toEqual({
    encoding: "cp437",
    text: "♥ ⌂",
  })
})

test("honors a UTF-8 BOM despite malformed UTF-8 or DOS-range controls", () => {
  expect(
    decodeNfo(Uint8Array.from([0xef, 0xbb, 0xbf, 0xff, 0x03]), "auto")
  ).toEqual({
    encoding: "utf-8",
    text: "\uFFFD\u0003",
  })
})
