// @vitest-environment node
import { readFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { beforeAll, expect, it } from "vitest"
import { getDocument, OPS } from "pdfjs-dist/legacy/build/pdf.mjs"
import type { PDFDocumentProxy } from "pdfjs-dist"

type Module = {
  FS: {
    writeFile(path: string, bytes: Uint8Array): void
    readFile(path: string): Uint8Array
  }
  ccall(
    name: string,
    result: string,
    argTypes: string[],
    args: string[]
  ): string
}

const sample = readFileSync(new URL("../sample-colors.pdf", import.meta.url))
let engine: Module

beforeAll(async () => {
  const loader = new URL("./generated/grayscale.mjs", import.meta.url)
  const { default: load } = await import(/* @vite-ignore */ loader.href)
  const wasmBinary = gunzipSync(
    readFileSync(new URL("./generated/grayscale.bin", import.meta.url))
  )
  engine = await load({ wasmBinary })
})

function fixture(name: string) {
  return readFileSync(new URL(`../fixtures/${name}`, import.meta.url))
}

function convert(pages: string, input = sample) {
  engine.FS.writeFile("/input.pdf", input)
  return JSON.parse(
    engine.ccall("convert_grayscale", "string", ["string"], [pages])
  )
}

async function readPdf<T>(
  bytes: Uint8Array,
  read: (pdf: PDFDocumentProxy) => Promise<T>
) {
  const task = getDocument({ data: new Uint8Array(bytes), verbosity: 0 })
  try {
    return await read(await task.promise)
  } finally {
    await task.destroy()
  }
}

async function readDocument(bytes: Uint8Array) {
  return readPdf(bytes, async (pdf) => {
    const pages = await Promise.all(
      Array.from({ length: pdf.numPages }, async (_, index) => {
        const page = await pdf.getPage(index + 1)
        const { items } = await page.getTextContent()
        return {
          dimensions: page.view,
          text: items.flatMap((item) => ("str" in item ? [item.str] : [])),
        }
      })
    )
    return {
      pages,
      bookmarks: (await pdf.getOutline())?.map(({ title }) => title),
    }
  })
}

it("converts selected pages and preserves text, geometry and bookmarks in the built engine", async () => {
  expect(convert("1")).toMatchObject({
    ok: true,
    pages: 2,
    converted: 1,
    images: 1,
  })
  const result = await readDocument(engine.FS.readFile("/output.pdf"))
  expect(result.pages[0]?.text).toContain("Studio activity report")
  expect(result).toEqual(await readDocument(sample))
})

it("rewrites all pages for a blank page selection", () => {
  expect(convert("")).toMatchObject({
    ok: true,
    pages: 2,
    converted: 2,
    images: 1,
  })
})

it("retains the configured visibility of layers on a selected page", async () => {
  expect(convert("1", fixture("optional-layer.pdf"))).toMatchObject({
    ok: true,
    converted: 1,
  })
  await readPdf(engine.FS.readFile("/output.pdf"), async (pdf) => {
    const visibility = await pdf.getOptionalContentConfig()
    for (const pageNumber of [1, 2]) {
      const page = await pdf.getPage(pageNumber)
      const { fnArray, argsArray } = await page.getOperatorList()
      const layer = argsArray[fnArray.indexOf(OPS.beginMarkedContentProps)]?.[1]
      expect(layer).toMatchObject({ type: "OCG" })
      expect(visibility.isVisible(layer)).toBe(false)
    }
  })
})

it("converts inherited form appearance colors only on the selected page", async () => {
  expect(convert("1", fixture("inherited-form.pdf"))).toMatchObject({
    ok: true,
    converted: 1,
  })
  await readPdf(engine.FS.readFile("/output.pdf"), async (pdf) => {
    for (const pageNumber of [1, 2]) {
      const page = await pdf.getPage(pageNumber)
      const annotations = (await page.getAnnotations()) as {
        subtype?: string
        fieldValue?: string
        defaultAppearanceData?: { fontColor: Uint8ClampedArray }
      }[]
      const widget = annotations.find(({ subtype }) => subtype === "Widget")
      const colors = widget?.defaultAppearanceData?.fontColor
      expect(widget?.fieldValue).toBe(`EDITABLE REQUIRED VALUE ${pageNumber}`)
      expect(colors?.length).toBe(3)
      expect(new Set(colors).size).toBe(pageNumber === 1 ? 1 : 3)
    }
  })
})

it("reports embedded signatures with an inherited field type", () => {
  expect(convert("", fixture("inherited-signature.pdf"))).toMatchObject({
    ok: true,
    signatures: 1,
  })
})

it("preserves the sample space for an image with a soft-mask matte", () => {
  expect(convert("", fixture("matte.pdf"))).toMatchObject({
    ok: true,
    images: 1,
    wrapped: 1,
    imagesKept: 0,
  })
})
