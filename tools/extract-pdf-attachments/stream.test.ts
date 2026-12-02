import { deflateSync } from "node:zlib"
import { PDFDocument, PDFRawStream } from "pdf-lib"
import { expect, test } from "vitest"
import { decodeAttachment } from "./stream"

test("recovers all PNG row modes after a separate ASCIIHex filter", async () => {
  const pdf = await PDFDocument.create()
  const filters = pdf.context.obj({
    Filter: ["ASCIIHexDecode", "FlateDecode"],
    DecodeParms: [null, { Predictor: 15, Columns: 3 }],
  })
  const pngRows = [
    0, 10, 20, 30, 1, 4, 5, 11, 2, 3, 3, 2, 3, 7, 3, 3, 4, 255, 2, 4,
  ]
  const compressed = deflateSync(Uint8Array.from(pngRows))
  const encoded = new TextEncoder().encode(compressed.toString("hex") + ">")
  expect(decodeAttachment(PDFRawStream.of(filters, encoded))).toEqual(
    Uint8Array.from([10, 20, 30, 4, 9, 20, 7, 12, 22, 10, 14, 21, 9, 16, 25])
  )
})

test("reverses horizontal differencing for packed TIFF samples", async () => {
  const pdf = await PDFDocument.create()
  const filters = pdf.context.obj({
    Filter: "FlateDecode",
    DecodeParms: { Predictor: 2, Colors: 2, Columns: 3, BitsPerComponent: 4 },
  })
  const encoded = deflateSync(new Uint8Array([0x29, 0x47, 0xf3]))
  expect(decodeAttachment(PDFRawStream.of(filters, encoded))).toEqual(
    new Uint8Array([0x29, 0x60, 0x53])
  )
})
