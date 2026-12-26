import {
  BlobReader,
  BlobWriter,
  TextReader,
  TextWriter,
  ZipReader,
  ZipWriter,
} from "@zip.js/zip.js"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { compressOffice } from "./compress"
import { optimizeImage } from "./optimize-image"

vi.mock("./optimize-image", () => ({ optimizeImage: vi.fn() }))

const declaration = `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
</Types>`

async function deck(
  parts: Record<string, string> = {},
  manifest = declaration
) {
  const writer = new ZipWriter(new BlobWriter(), { useWebWorkers: false })
  const files = {
    "[Content_Types].xml": manifest,
    "ppt/presentation.xml": "<presentation>Editable text</presentation>",
    ...parts,
  }
  for (const [path, data] of Object.entries(files))
    await writer.add(path, new TextReader(data), {
      level: /\.(xml|png)$/.test(path) ? 6 : 0,
    })
  return new File([await writer.close()], "Slides.pptx")
}

async function unpack(blob: Blob) {
  const reader = new ZipReader(new BlobReader(blob), { useWebWorkers: false })
  try {
    return Object.fromEntries(
      await Promise.all(
        (await reader.getEntries())
          .filter((entry) => !entry.directory)
          .map(async (entry) => [
            entry.filename,
            await entry.getData(new TextWriter(), { checkSignature: true }),
          ])
      )
    )
  } finally {
    await reader.close()
  }
}

beforeEach(() => vi.mocked(optimizeImage).mockReset())

describe("compressPresentation", () => {
  it("replaces only selected pictures and preserves the rest of an editable PPTX", async () => {
    const source = await deck({
      "ppt/assets/photo.jpg": "original jpeg ".repeat(2000),
      "ppt/media/figure.png": "small png ".repeat(10),
      "ppt/media/clip.mp4": "unchanged video",
      "ppt/slides/slide1.xml": "<slide>Slide content</slide>",
      "ppt/slides/_rels/slide1.xml.rels": "<Relationships />",
      "docProps/thumbnail.jpeg": "unchanged file preview",
    })
    const progress = vi.fn()
    vi.mocked(optimizeImage)
      .mockResolvedValueOnce(new Blob(["smaller JPEG"], { type: "image/jpeg" }))
      .mockResolvedValueOnce(null)
    const result = await compressOffice("pptx", source, "balanced", progress)
    expect(result.kind).toBe("ready")
    if (result.kind !== "ready") return
    expect(result.output.size).toBeLessThan(source.size)
    expect(result.output.type).toMatch(/presentationml\.presentation$/)
    expect(await unpack(result.output)).toEqual({
      ...(await unpack(source)),
      "ppt/assets/photo.jpg": "smaller JPEG",
    })
    const outputZip = new ZipReader(new BlobReader(result.output))
    const editedPicture = (await outputZip.getEntries()).find(
      (entry) => entry.filename === "ppt/assets/photo.jpg"
    )
    expect(editedPicture?.bitFlag?.dataDescriptor).toBe(false)
    await outputZip.close()
    expect(progress.mock.calls).toEqual([
      [1, 2],
      [2, 2],
    ])
    expect(
      vi
        .mocked(optimizeImage)
        .mock.calls.map(([, type, preset]) => [type, preset])
    ).toEqual([
      ["image/jpeg", "balanced"],
      ["image/png", "balanced"],
    ])
  })

  it("reports valid presentations with no JPEG or PNG pictures", async () => {
    const source = await deck({
      "ppt/media/clip.mp4": "video",
      "docProps/thumbnail.jpeg": "preview",
    })
    expect(await compressOffice("pptx", source, "high", vi.fn())).toEqual({
      kind: "noPictures",
    })
    expect(optimizeImage).not.toHaveBeenCalled()
  })

  it("keeps the source when the preset creates no smaller file", async () => {
    const source = await deck({ "ppt/media/photo.jpg": "jpeg" })
    vi.mocked(optimizeImage)
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(new Blob(["larger image".repeat(300)]))
    expect(await compressOffice("pptx", source, "high", vi.fn())).toEqual({
      kind: "noSavings",
    })
    expect(await compressOffice("pptx", source, "small", vi.fn())).toEqual({
      kind: "noSavings",
    })
  })

  it("distinguishes unsupported packages from empty media", async () => {
    const mislabeled = await deck(
      {},
      declaration.replace(
        "presentationml.presentation",
        "wordprocessingml.document"
      )
    )
    expect(
      await compressOffice("pptx", mislabeled, "balanced", vi.fn())
    ).toEqual({ kind: "invalid" })
    expect(
      await compressOffice(
        "pptx",
        new File(["bad"], "Bad.pptx"),
        "balanced",
        vi.fn()
      )
    ).toEqual({ kind: "invalid" })
    const signed = await deck({ "_xmlsignatures/sig1.xml": "<Signed />" })
    expect(await compressOffice("pptx", signed, "balanced", vi.fn())).toEqual({
      kind: "signed",
    })
    const customSignature = await deck(
      { "signing/origin.sign": "signature origin" },
      declaration.replace(
        "</Types>",
        '<Default Extension="sign" ContentType="application/vnd.openxmlformats-package.digital-signature-origin"/></Types>'
      )
    )
    expect(
      await compressOffice("pptx", customSignature, "balanced", vi.fn())
    ).toEqual({ kind: "signed" })
  })

  it("keeps an image whose original ZIP member is smaller than the replacement", async () => {
    const source = await deck({
      "ppt/media/large.jpg": "original jpeg ".repeat(2000),
      "ppt/media/figure.png": "compressible PNG data ".repeat(2000),
    })
    vi.mocked(optimizeImage)
      .mockResolvedValueOnce(new Blob(["smaller JPEG"], { type: "image/jpeg" }))
      .mockResolvedValueOnce(
        new Blob(["larger in ZIP ".repeat(500)], { type: "image/png" })
      )
    const result = await compressOffice("pptx", source, "balanced", vi.fn())
    expect(result.kind).toBe("ready")
    if (result.kind !== "ready") return
    expect(await unpack(result.output)).toEqual({
      ...(await unpack(source)),
      "ppt/media/large.jpg": "smaller JPEG",
    })
  })
})

it("compresses Word media while preserving other parts and rejecting renamed presentations", async () => {
  const doc = declaration
    .replace("ppt/presentation.xml", "word/document.xml")
    .replace("presentationml.presentation", "wordprocessingml.document")
  const original = await deck(
    {
      "word/document.xml": "<w:document>Editable report</w:document>",
      "word/header1.xml": "Header and date",
      "word/media/image1.jpeg": "original data ".repeat(2000),
      "customXml/image.png": "non-document data",
    },
    doc
  )
  const file = new File([original], "Report.DOCX")
  vi.mocked(optimizeImage).mockResolvedValueOnce(new Blob(["small"]))
  const r = await compressOffice("docx", file, "small", vi.fn())
  expect(r.kind).toBe("ready")
  if (r.kind !== "ready") return
  expect(r.output.type).toMatch(/wordprocessingml\.document$/)
  expect(await unpack(r.output)).toEqual({
    ...(await unpack(file)),
    "word/media/image1.jpeg": "small",
  })
  expect(optimizeImage).toHaveBeenCalledTimes(1)
  expect(
    await compressOffice(
      "docx",
      new File([await deck()], "Fake.docx"),
      "balanced",
      vi.fn()
    )
  ).toEqual({ kind: "invalid" })
  expect(await compressOffice("pptx", file, "high", vi.fn())).toEqual({
    kind: "invalid",
  })
})

it("only replaces Excel media and preserves worksheet formulas and charts", async () => {
  const manifest = declaration
    .replace("ppt/presentation.xml", "xl/workbook.xml")
    .replace("presentationml.presentation", "spreadsheetml.sheet")
  const archive = await deck(
    {
      "xl/workbook.xml": "<workbook/>",
      "xl/worksheets/sheet1.xml": "<worksheet><f>SUM(A1:A8)</f></worksheet>",
      "xl/charts/chart1.xml": "<chart/>",
      "xl/media/photo.JPG": "original picture".repeat(2000),
      "xl/embeddings/other.png": "unchanged",
      "docProps/thumbnail.jpeg": "preview",
    },
    manifest
  )
  const file = new File([archive], "Catalog.XLSX")
  vi.mocked(optimizeImage).mockResolvedValueOnce(new Blob(["smaller"]))
  const result = await compressOffice("xlsx", file, "balanced", vi.fn())
  expect(result.kind).toBe("ready")
  if (result.kind !== "ready") return
  expect(result.output.type).toBe(
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  )
  expect(await unpack(result.output)).toEqual({
    ...(await unpack(file)),
    "xl/media/photo.JPG": "smaller",
  })
  expect(optimizeImage).toHaveBeenCalledTimes(1)
  const renamed = new File([await deck()], "Fake.xlsx")
  expect(await compressOffice("xlsx", renamed, "high", vi.fn())).toEqual({
    kind: "invalid",
  })
})

it("limits cumulative image expansion before decoding and excludes pass-through files", async () => {
  const source = await deck({
    "ppt/media/one.jpg": "photo",
    "ppt/notes.xml": "notes",
  })
  const reader = new ZipReader(new BlobReader(source), { useWebWorkers: false })
  const entries = await reader.getEntries()
  const picture = entries.find((e) => e.filename.endsWith(".jpg"))!
  const notes = entries.find((e) => e.filename.endsWith("notes.xml"))!
  const enumerate = vi.spyOn(ZipReader.prototype, "getEntriesGenerator")
  try {
    enumerate.mockImplementationOnce(async function* () {
      yield* entries
      for (let i = 0; i < 9; i++)
        yield {
          ...picture,
          filename: `ppt/media/${i}.jpg`,
          uncompressedSize: 64 * 1024 ** 2,
        }
      return true
    })
    expect(await compressOffice("pptx", source, "small", vi.fn())).toEqual({
      kind: "failed",
    })
    expect(optimizeImage).not.toHaveBeenCalled()
    enumerate.mockImplementationOnce(async function* () {
      for (const e of entries)
        yield e === notes ? { ...e, uncompressedSize: 1024 ** 3 } : e
      return true
    })
    vi.mocked(optimizeImage).mockResolvedValueOnce(null)
    expect(await compressOffice("pptx", source, "small", vi.fn())).toEqual({
      kind: "noSavings",
    })
    expect(optimizeImage).toHaveBeenCalledTimes(1)
  } finally {
    enumerate.mockRestore()
    await reader.close()
  }
})
