import { PDFDocument, PDFName, type PDFStream } from "pdf-lib"
import { expect, test, vi } from "vitest"
import { deflateSync } from "node:zlib"
import { extract } from "./extract"

async function pdf(doc: PDFDocument, streams: PDFStream[]) {
  const c = doc.context
  const refs = streams.map((stream) => c.register(stream))
  const fonts = Object.fromEntries(
    refs.map((ref, i) => [
      "F" + i,
      {
        Subtype: "Type0",
        BaseFont: "ABCDEF+Demo/../test",
        DescendantFonts: [{ FontDescriptor: { FontFile2: ref } }],
      },
    ])
  )
  const form = c.register(
    c.stream("", { Subtype: "Form", Resources: { Font: fonts } })
  )
  for (let i = 0; i < 2; i++)
    doc.addPage().node.set(
      PDFName.of("Resources"),
      c.obj({
        XObject: { Nested: form },
        Font: {
          Plain: { Subtype: "Type1" },
          Alias: {
            Subtype: "TrueType",
            FontDescriptor: { FontFile2: refs[0] },
          },
        },
      })
    )
  return new File([Uint8Array.from(await doc.save())], "sample.pdf")
}
const ttf = "\x00\x01\x00\x00test data"
test("exports shared streams once, names distinct files safely, and skips malformed programs", async () => {
  const doc = await PDFDocument.create()
  const c = doc.context
  const result = await extract(
    await pdf(doc, [
      c.stream(deflateSync(Buffer.from(ttf)), { Filter: ["FlateDecode"] }),
      c.stream("OTTOtest data"),
      c.stream("%!PS-AdobeFont"),
      c.stream("\x01\x00\x04\x01test data"),
      c.stream("truefont data"),
      c.stream("unknown data"),
      c.stream("OTTO"),
      c.stream("bad", { Filter: "FlateDecode" }),
      c.stream(ttf, { Filter: ["ASCII85Decode", "FlateDecode"] }),
      c.flateStream(ttf, { DecodeParms: { Predictor: 12 } }),
    ])
  )
  if (typeof result === "string") throw Error(result)
  expect(result.skipped).toBe(5)
  expect(result.files.map((f) => f.file.name)).toEqual(
    ["ttf", "otf", "type1", "cff", "ttf"].map(
      (ext, i) => i + 1 + "-ABCDEF+Demo_test." + ext
    )
  )
  expect(await result.files[0]!.file.text()).toBe(ttf)
})
test("accepts explicit Flate defaults and rejects invalid parameters", async () => {
  const doc = await PDFDocument.create()
  const c = doc.context
  const result = await extract(
    await pdf(doc, [
      c.flateStream(ttf, { DecodeParms: {} }),
      c.flateStream(ttf, { DecodeParms: { Predictor: 1 } }),
      c.stream(deflateSync(Buffer.from(ttf)), {
        Filter: ["FlateDecode"],
        DecodeParms: [null],
      }),
      c.flateStream(ttf, { DecodeParms: "invalid" }),
    ])
  )
  if (typeof result === "string") throw Error(result)
  expect(result.skipped).toBe(1)
  expect(
    await Promise.all(result.files.map(({ file }) => file.text()))
  ).toEqual([ttf, ttf, ttf])
})
test("limits input size, stream count and combined expansion", async () => {
  expect(await extract({ size: 33 * 1024 * 1024 } as File)).toBe("limit")
  const doc = await PDFDocument.create()
  expect(
    await extract(
      await pdf(
        doc,
        Array.from({ length: 201 }, () => doc.context.stream(ttf))
      )
    )
  ).toBe("limit")
  const large = await PDFDocument.create()
  const data = deflateSync(new Uint8Array(1024 * 1024))
  expect(
    await extract(
      await pdf(
        large,
        Array.from({ length: 65 }, () =>
          large.context.stream(data, { Filter: "FlateDecode" })
        )
      )
    )
  ).toBe("limit")
})
test("worker reports parse failures and builds a ZIP", async () => {
  const worker = {
    postMessage: vi.fn(),
    onmessage: null! as (event: { data: File | File[] }) => Promise<void>,
  }
  vi.stubGlobal("self", worker)
  const original = PDFName.of
  try {
    await import("./worker")
    const file = new File(["invalid"], "a.pdf")
    await worker.onmessage({ data: file })
    expect(worker.postMessage).toHaveBeenLastCalledWith("failed")
    await worker.onmessage({ data: [file] })
    expect(worker.postMessage).toHaveBeenLastCalledWith(expect.any(Blob))
    await worker.onmessage({ data: [file, file] })
    expect(worker.postMessage).toHaveBeenLastCalledWith(null)
  } finally {
    PDFName.of = original
    vi.unstubAllGlobals()
  }
})
