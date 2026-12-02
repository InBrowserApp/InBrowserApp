import {
  BlobReader,
  BlobWriter,
  TextReader,
  TextWriter,
  ZipReader,
  ZipWriter,
} from "@zip.js/zip.js"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { compressPresentation } from "./compress"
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
    const result = await compressPresentation(source, "balanced", progress)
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
    expect(await compressPresentation(source, "high", vi.fn())).toEqual({
      kind: "noPictures",
    })
    expect(optimizeImage).not.toHaveBeenCalled()
  })

  it("keeps the source when the preset creates no smaller file", async () => {
    const source = await deck({ "ppt/media/photo.jpg": "jpeg" })
    vi.mocked(optimizeImage)
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(new Blob(["larger image".repeat(300)]))
    expect(await compressPresentation(source, "high", vi.fn())).toEqual({
      kind: "noSavings",
    })
    expect(await compressPresentation(source, "small", vi.fn())).toEqual({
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
    expect(await compressPresentation(mislabeled, "balanced", vi.fn())).toEqual(
      { kind: "invalid" }
    )
    expect(
      await compressPresentation(
        new File(["bad"], "Bad.pptx"),
        "balanced",
        vi.fn()
      )
    ).toEqual({ kind: "invalid" })
    const signed = await deck({ "_xmlsignatures/sig1.xml": "<Signed />" })
    expect(await compressPresentation(signed, "balanced", vi.fn())).toEqual({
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
      await compressPresentation(customSignature, "balanced", vi.fn())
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
    const result = await compressPresentation(source, "balanced", vi.fn())
    expect(result.kind).toBe("ready")
    if (result.kind !== "ready") return
    expect(await unpack(result.output)).toEqual({
      ...(await unpack(source)),
      "ppt/media/large.jpg": "smaller JPEG",
    })
  })
})
