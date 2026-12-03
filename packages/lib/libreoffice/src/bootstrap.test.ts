import { readFileSync } from "node:fs"
import { runInNewContext } from "node:vm"
import { expect, test, vi } from "vitest"

const source = readFileSync("packages/lib/libreoffice/src/bootstrap.js", "utf8")
async function run(
  format?: string,
  rectangles = "0, 0, 4000, 6000; 0, 0, 0, 0; 0, 7000, 8000, 4000",
  output = "pdf"
) {
  const heap = new Uint8Array(new SharedArrayBuffer(8192))
  const encoder = new TextEncoder()
  heap.set(encoder.encode(rectangles + "\0"), 4096)
  let offset = 16
  const self = {
    Worker: class {},
    postMessage: vi.fn(),
    onmessage: undefined as unknown as (event: {
      data: unknown
    }) => Promise<void>,
    Module: {} as Record<string, any>,
  }
  const strings = (pointer: number) => {
    const end = heap.indexOf(0, pointer)
    return new TextDecoder().decode(new Uint8Array(heap.subarray(pointer, end)))
  }
  const save = vi.fn(
    (_document: number, path: number, type: number, options: number) => {
      expect(strings(path)).toBe("file:///tmp/output." + output)
      expect(strings(type)).toBe(output)
      return output === "pdf" ? JSON.parse(strings(options)) : strings(options)
    }
  )
  const parts = vi.fn(() => 3)
  const pageRectangles = vi.fn(() => 4096)
  const free = vi.fn()
  runInNewContext(source, {
    self,
    Uint8Array,
    TextEncoder,
    TextDecoder,
    Blob,
    URL: { createObjectURL: () => "blob:thread", revokeObjectURL: vi.fn() },
    setTimeout: (callback: () => void) => callback(),
    importScripts: () => {
      Object.assign(self.Module, {
        HEAPU8: heap,
        _malloc: (size: number) => {
          const pointer = offset
          offset += size
          return pointer
        },
        _free: free,
        ENV: {},
        FS: {
          writeFile: vi.fn(),
          readFile: (path: string) => {
            expect(path).toBe("/tmp/output." + output)
            return new Uint8Array([1, 2, 3, 4])
          },
        },
        _libreofficekit_hook: () => 1,
        _lok_documentLoadWithOptions: (
          _office: number,
          path: number,
          options: number
        ) => {
          expect(strings(path)).toBe(
            "file:///tmp/input." +
              (format === "writer" ? "odt" : (format ?? "ppt"))
          )
          expect(strings(options)).toContain("EnableMacrosExecution=false")
          return 2
        },
        _lok_documentGetDocumentType: () =>
          ["writer", "rtf", "doc", "odt", "docx"].includes(format ?? "")
            ? 0
            : 2,
        _lok_documentSaveAs: (...args: Parameters<typeof save>) => {
          save(...args)
          return 1
        },
        _lok_documentGetPartPageRectangles: pageRectangles,
        _lok_documentGetParts: parts,
      })
      self.Module.onRuntimeInitialized()
    },
  })
  await self.onmessage({
    data: {
      format,
      output,
      input: new ArrayBuffer(1),
      guard: "",
      assets: {
        engine: "/engine.js",
        fonts: [new ArrayBuffer(1), new ArrayBuffer(1), new ArrayBuffer(1)],
      },
    },
  })
  return {
    post: self.postMessage,
    parts,
    pageRectangles,
    free,
    options: save.mock.results[0]?.value,
  }
}

test("keeps Writer automatic blank pages and uses twips rather than slide parts", async () => {
  const result = await run("writer")
  expect(result.post).toHaveBeenLastCalledWith(
    expect.objectContaining({
      type: "result",
      pages: 3,
      dimensions: [
        { width: 200, height: 300 },
        null,
        { width: 400, height: 200 },
      ],
    }),
    [expect.any(ArrayBuffer)]
  )
  expect(result.parts).not.toHaveBeenCalled()
  expect(result.free).toHaveBeenCalledWith(4096)
  expect(result.options.IsSkipEmptyPages).toEqual({
    type: "boolean",
    value: "false",
  })
  expect(result.options.ExportFormFields).toEqual({
    type: "boolean",
    value: "false",
  })
})
test.each(["0, 0, 0, 10", "0, 0, -1, 5", "0, 0, NaN, 10", "0, 0, 10"])(
  "rejects invalid native page extent %s",
  async (rectangles) => {
    const result = await run("writer", rectangles)
    expect(result.post).toHaveBeenLastCalledWith({
      type: "error",
      code: "invalid",
    })
    expect(result.free).toHaveBeenCalledWith(4096)
  }
)
test.each(["ppt", "odp"])("exports %s presentation slides", async (format) => {
  const result = await run(format)
  expect(result.post).toHaveBeenLastCalledWith(
    expect.objectContaining({ type: "result", pages: 3 }),
    [expect.any(ArrayBuffer)]
  )
  expect(result.post.mock.calls.at(-1)![0]).not.toHaveProperty("dimensions")
  expect(result.parts).toHaveBeenCalledOnce()
  expect(result.options.ExportHiddenSlides).toEqual({
    type: "boolean",
    value: "true",
  })
  expect(result.options).not.toHaveProperty("IsSkipEmptyPages")
})

test("loads RTF through Writer and checks native page geometry", async () => {
  const result = await run("rtf")
  expect(result.post).toHaveBeenLastCalledWith(
    expect.objectContaining({
      type: "result",
      pages: 3,
      dimensions: expect.anything(),
    }),
    [expect.any(ArrayBuffer)]
  )
  expect(result.parts).not.toHaveBeenCalled()
  expect(result.options.IsSkipEmptyPages.value).toBe("false")
})

test.each([
  ["doc", "docx"],
  ["ppt", "pptx"],
  ["odt", "docx"],
  ["docx", "odt"],
  ["rtf", "docx"],
])(
  "exports a legacy %s file as editable %s without PDF page handling",
  async (format, output) => {
    const result = await run(format, undefined, output)
    expect(result.post).toHaveBeenLastCalledWith(
      { type: "result", bytes: expect.any(ArrayBuffer) },
      [expect.any(ArrayBuffer)]
    )
    expect(result.options).toBe("")
    expect(result.parts).not.toHaveBeenCalled()
    expect(result.pageRectangles).not.toHaveBeenCalled()
  }
)
