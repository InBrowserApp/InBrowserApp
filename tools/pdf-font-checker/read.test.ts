import { PDFDocument, PDFName, type PDFDict } from "pdf-lib"
import { expect, test, vi } from "vitest"
import { inspect } from "./read"

async function file(doc: PDFDocument) {
  const bytes = await doc.save({ addDefaultPage: false })
  return { size: bytes.length, arrayBuffer: async () => bytes.buffer } as File
}
test("distinguishes same-name fonts and tracks nested forms once per page", async () => {
  const doc = await PDFDocument.create()
  const c = doc.context
  const base = c.register(c.obj({ Subtype: "Type1", BaseFont: "Helvetica" }))
  const program = c.register(c.stream("font"))
  const embedded = c.register(
    c.obj({
      Subtype: "Type0",
      BaseFont: "Helvetica",
      DescendantFonts: [{ FontDescriptor: { FontFile2: program } }],
      ToUnicode: c.register(c.stream("map")),
    })
  )
  const form = c.stream("q Q", { Type: "XObject", Subtype: "Form" })
  const ref = c.register(form)
  form.dict.set(
    PDFName.of("Resources"),
    c.obj({ Font: { F: embedded }, XObject: { Self: ref } })
  )
  const first = doc.addPage()
  first.node.set(
    PDFName.of("Resources"),
    c.obj({
      Font: { F1: base, F2: base },
      XObject: {
        A: ref,
        B: ref,
        Plain: c.register(c.stream("q Q", { Subtype: "Form" })),
        Img: c.register(c.stream("pixels", { Subtype: "Image" })),
      },
    })
  )
  doc
    .addPage()
    .node.set(PDFName.of("Resources"), c.obj({ Font: { F: embedded } }))
  expect(await inspect(await file(doc))).toEqual([
    {
      name: "Helvetica",
      type: "Type1",
      status: "missing",
      subset: false,
      unicode: false,
      pages: [1],
    },
    {
      name: "Helvetica",
      type: "Type0",
      status: "embedded",
      subset: false,
      unicode: true,
      pages: [1, 2],
    },
  ])
})
test("recognizes subset prefixes and represents incomplete font data conservatively", async () => {
  const doc = await PDFDocument.create()
  const c = doc.context
  const stream = c.register(c.stream("data"))
  const fonts = c.obj({
    A: {
      Subtype: "TrueType",
      BaseFont: "ABCDEF+Book",
      FontDescriptor: { FontFile2: stream },
    },
    B: {
      Subtype: "Type3",
      Name: "Shapes",
      CharProcs: { A: c.register(c.stream("")), B: stream },
    },
    C: { Subtype: "Type0" },
    D: { Subtype: "Type3" },
    E: {
      Subtype: "TrueType",
      FontDescriptor: { FontFile2: c.register(c.stream("")) },
    },
    F: { Subtype: "Type1", FontDescriptor: {} },
    G: {},
    H: { Subtype: "Type3", CharProcs: { A: c.register(c.stream("")) } },
  })
  doc.addPage().node.set(PDFName.of("Resources"), c.obj({ Font: fonts }))
  const result = await inspect(await file(doc))
  expect(result).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        name: "ABCDEF+Book",
        status: "embedded",
        subset: true,
      }),
      expect.objectContaining({ name: "Shapes", status: "embedded" }),
      expect.objectContaining({ name: "/F", status: "missing" }),
      ...["/C", "/D", "/E", "/G", "/H"].map((name) =>
        expect.objectContaining({ name, status: "unknown" })
      ),
    ])
  )
})
test("checks file size before reading and rejects unsupported inputs", async () => {
  expect(await inspect({ size: 33 * 1024 * 1024 } as File)).toBe("limit")
  const doc = await PDFDocument.create()
  expect(await inspect(await file(doc))).toBe("failed")
  const page = doc.addPage()
  expect(await inspect(await file(doc))).toEqual([])
  page.node.delete(PDFName.of("Resources"))
  expect(await inspect(await file(doc))).toEqual([])
  doc.context.trailerInfo.Encrypt = doc.context.register(doc.context.obj({}))
  expect(await inspect(await file(doc))).toBe("locked")
})
test("limits pages, font names and repeated resource traversal", async () => {
  const doc = await PDFDocument.create()
  const c = doc.context
  const page = doc.addPage()
  const fonts = c.obj({ F: { BaseFont: "x".repeat(513) } })
  page.node.set(PDFName.of("Resources"), c.obj({ Font: fonts }))
  expect(await inspect(await file(doc))).toBe("limit")
  const mock = vi.spyOn(doc, "getPages")
  const load = vi.spyOn(PDFDocument, "load").mockResolvedValue(doc)
  try {
    mock.mockReturnValue(Array(2001).fill(page))
    expect(await inspect(await file(doc))).toBe("limit")
    mock.mockReturnValue(Array(2000).fill(page))
    for (const kind of ["Font", "XObject"]) {
      const many: PDFDict = c.obj({})
      for (let i = 0; i < 51; i++)
        many.set(PDFName.of("F" + i), c.obj({ Subtype: "Type1" }))
      page.node.set(PDFName.of("Resources"), c.obj({ [kind]: many }))
      expect(await inspect(await file(doc))).toBe("limit")
    }
  } finally {
    load.mockRestore()
    mock.mockRestore()
  }
})

test("worker handles unreadable files and distinguishes lowercase escapes from literal hashes", async () => {
  const originalName = PDFName.of
  const worker = {
    postMessage: vi.fn(),
    onmessage: undefined as
      | undefined
      | ((event: { data: File }) => Promise<void>),
  }
  vi.stubGlobal("self", worker)
  try {
    await import("./worker")
    await worker.onmessage!({ data: new File(["broken"], "bad.pdf") })
    expect(worker.postMessage).toHaveBeenCalledWith("failed")
    const doc = await PDFDocument.create()
    doc.addPage().node.set(
      PDFName.of("Resources"),
      doc.context.obj({
        Font: {
          A: { BaseFont: "ABCDEF_2bFont", Subtype: "Type1" },
          B: { BaseFont: "ABCDEF_232bFont", Subtype: "Type1" },
        },
      })
    )
    // Insert raw escapes after serialization so pdf-lib cannot normalize the fixture.
    const bytes = await doc.save({ useObjectStreams: false })
    const raw = bytes.map((byte) => (byte === 0x5f ? 0x23 : byte))
    await worker.onmessage!({ data: new File([raw], "names.pdf") })
    expect(worker.postMessage).toHaveBeenLastCalledWith([
      expect.objectContaining({ name: "ABCDEF+Font", subset: true }),
      expect.objectContaining({ name: "ABCDEF#2bFont", subset: false }),
    ])
  } finally {
    PDFName.of = originalName
    vi.unstubAllGlobals()
  }
})

test("reads graphic state fonts, UTF-8 names and escaped legacy bytes", async () => {
  const doc = await PDFDocument.create()
  const c = doc.context
  const font = c.register(
    c.obj({ Subtype: "TrueType", BaseFont: "ABCDEF+#E5#AE#8B#E4#BD#93" })
  )
  const graphics = c.register(c.obj({ Font: [font, 16] }))
  doc
    .addPage()
    .node.set(
      PDFName.of("Resources"),
      c.obj({ ExtGState: { G: graphics, Alpha: { ca: 1 } } })
    )
  doc.addPage().node.set(
    PDFName.of("Resources"),
    c.obj({
      Font: { F: font, Legacy: { BaseFont: "Caf#E9", Subtype: "Type1" } },
    })
  )
  expect(await inspect(await file(doc))).toEqual([
    expect.objectContaining({
      name: "ABCDEF+宋体",
      subset: true,
      pages: [1, 2],
    }),
    expect.objectContaining({ name: "Caf#E9", pages: [2] }),
  ])
})

test("tracks fonts in shared soft mask groups and ignores a disabled mask", async () => {
  const doc = await PDFDocument.create()
  const c = doc.context
  const font = c.register(c.obj({ Subtype: "Type1", BaseFont: "Courier" }))
  const group = c.register(
    c.stream("BT /F 12 Tf (Mask) Tj ET", {
      Subtype: "Form",
      Group: { S: "Transparency" },
      Resources: { Font: { F: font } },
    })
  )
  const mask = c.register(c.obj({ S: "Luminosity", G: group }))
  doc.addPage().node.set(
    PDFName.of("Resources"),
    c.obj({
      ExtGState: { A: { SMask: mask }, B: { SMask: mask } },
    })
  )
  doc.addPage().node.set(
    PDFName.of("Resources"),
    c.obj({
      ExtGState: { Reset: { SMask: "None" } },
    })
  )
  expect(await inspect(await file(doc))).toEqual([
    expect.objectContaining({ name: "Courier", pages: [1] }),
  ])
})
