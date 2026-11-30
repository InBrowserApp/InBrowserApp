// @vitest-environment jsdom
import { BlobReader, TextWriter, ZipReader } from "@zip.js/zip.js"
import { expect, it, vi } from "vitest"
import { convertManuscript } from "./convert"
import messages from "./messages/en.json"
import type { Manuscript } from "./types"

const settings: Omit<Manuscript, "source"> = {
  format: "markdown",
  title: "",
  author: "",
  language: "",
}

function convert(source: string, overrides: Partial<Manuscript> = {}) {
  return convertManuscript(
    { ...settings, source, ...overrides },
    new AbortController().signal,
    messages
  )
}

async function readEntries(file: Blob) {
  const zip = new ZipReader(new BlobReader(file))
  try {
    const entries = new Map<string, string>()
    for (const entry of await zip.getEntries()) {
      if (!entry.directory) {
        entries.set(entry.filename, await entry.getData(new TextWriter()))
      }
    }
    return entries
  } finally {
    await zip.close()
  }
}

it("makes a navigation entry per top-level chapter and keeps opening text and subheadings", async () => {
  const result = await convert(
    "A note before the chapters.\n\n# Café Notes\n\n**Strong** text.\n\n## A section\n\n> Quoted.\n\n# Part Two\n\n[Go back](#café-notes)\n",
    { author: "A. Writer", language: "en-GB" }
  )
  const entries = await readEntries(result.file)
  expect(result.filename).toBe("Café Notes.epub")
  expect(result.chapterCount).toBe(2)
  expect(result.unresolved).toBe(false)
  expect(entries.get("mimetype")).toBe("application/epub+zip")
  expect(entries.get("EPUB/chapter-1.xhtml")).toContain(
    "A note before the chapters."
  )
  expect(entries.get("EPUB/chapter-1.xhtml")).toContain(
    "<strong>Strong</strong>"
  )
  expect(entries.get("EPUB/chapter-1.xhtml")).toContain("<h2")
  expect(entries.get("EPUB/chapter-2.xhtml")).toContain(
    'href="chapter-1.xhtml#source-anchor-1"'
  )
  expect(entries.get("EPUB/nav.xhtml")).toContain("Part Two")
  const packageDocument = new DOMParser().parseFromString(
    entries.get("EPUB/package.opf")!,
    "application/xml"
  )
  expect(
    packageDocument.getElementsByTagNameNS("*", "language")[0]?.textContent
  ).toBe("en-GB")
  expect(
    packageDocument.getElementsByTagNameNS("*", "creator")[0]?.textContent
  ).toBe("A. Writer")
})

it("uses HTML metadata, handles nested document wrappers, and preserves alt text and broken-link labels", async () => {
  const result = await convert(
    '<!doctype html><html lang="ja"><head><title>Travel Journal</title></head>' +
      '<body><main><article><h1 id="入口">Start</h1><p>Introduction</p>' +
      '<h1>Second</h1><a href="#%E5%85%A5%E5%8F%A3">First</a>' +
      '<a href="#%bad">Unresolved</a><a href="#photo">See photo</a>' +
      '<img id="photo" src="https://example.invalid/image.png" alt="Mountain">' +
      "<script>scriptText</script><style>styleText</style></article></main></body></html>",
    { format: "html" }
  )
  const entries = await readEntries(result.file)
  expect(result.title).toBe("Travel Journal")
  expect(result.chapterCount).toBe(2)
  expect(result.missing).toBe(true)
  expect(result.unresolved).toBe(true)
  expect(entries.get("EPUB/chapter-2.xhtml")).toContain(
    'href="chapter-1.xhtml#source-anchor-1"'
  )
  expect(entries.get("EPUB/chapter-2.xhtml")).toContain("Unresolved")
  expect(entries.get("EPUB/chapter-2.xhtml")).toContain("Mountain")
  expect(entries.get("EPUB/chapter-2.xhtml")).toContain("<a>See photo</a>")
  expect(entries.get("EPUB/chapter-2.xhtml")).not.toMatch(
    /example\.invalid|scriptText|styleText/
  )
  const packageDocument = new DOMParser().parseFromString(
    entries.get("EPUB/package.opf")!,
    "application/xml"
  )
  expect(
    packageDocument.getElementsByTagNameNS("*", "language")[0]?.textContent
  ).toBe("ja")
})

it("accepts custom metadata and plain Markdown without a heading", async () => {
  const result = await convert("Some text without a heading.", {
    title: "Custom: Book",
  })
  expect(result.title).toBe("Custom: Book")
  expect(result.filename).toBe("Custom- Book.epub")
  expect(result.chapterCount).toBe(1)
})

it("rejects manuscripts with no readable content", async () => {
  await expect(convert("  ")).rejects.toThrow("empty")
  await expect(
    convert('<img src="https://example.invalid/image.png">', { format: "html" })
  ).rejects.toThrow("empty")
})

it("preserves an explicit inherited reading direction in the exported chapters", async () => {
  const result = await convert(
    '<html dir="rtl" lang="ar"><body><h1>First chapter</h1><p>مرحبًا</p><h1>Second chapter</h1><p>المقدمة</p></body></html>',
    { format: "html" }
  )
  const entries = await readEntries(result.file)
  for (const index of [1, 2]) {
    const chapter = new DOMParser().parseFromString(
      entries.get("EPUB/chapter-" + index + ".xhtml")!,
      "application/xhtml+xml"
    )
    const content = chapter.querySelector("section")
    expect(content?.getAttribute("dir")).toBe("rtl")
    expect(content?.getAttribute("lang")).toBe("ar")
  }
})

it("embeds a PNG whose data URL uses an uppercase MIME type", async () => {
  vi.stubGlobal(
    "Image",
    class {
      onload?: () => void
      naturalWidth = 1
      decode = () => Promise.resolve()
      removeAttribute() {}
      set src(_value: string) {
        this.onload?.()
      }
    }
  )
  try {
    const result = await convert(
      '<h1>With Image</h1><img alt="Map" src="data:IMAGE/PNG;base64,iVBORw0KGgo=">',
      { format: "html" }
    )
    const entries = await readEntries(result.file)
    expect(entries.has("EPUB/images/image-0.png")).toBe(true)
    expect(entries.get("EPUB/chapter-1.xhtml")).toContain(
      'src="images/image-0.png"'
    )
    expect(result.missing).toBe(false)
  } finally {
    vi.unstubAllGlobals()
  }
})
