// @vitest-environment node
import { readFileSync } from "node:fs"
import { gunzipSync } from "node:zlib"
import { beforeAll, expect, it } from "vitest"
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs"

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

function convert(pages: string) {
  engine.FS.writeFile("/input.pdf", sample)
  return JSON.parse(
    engine.ccall("convert_grayscale", "string", ["string"], [pages])
  )
}

async function readDocument(bytes: Uint8Array) {
  const task = getDocument({ data: new Uint8Array(bytes), verbosity: 0 })
  try {
    const pdf = await task.promise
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
  } finally {
    await task.destroy()
  }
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
