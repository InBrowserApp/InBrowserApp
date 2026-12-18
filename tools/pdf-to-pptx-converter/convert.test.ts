import { afterEach, expect, test, vi } from "vitest"
import { openPdfDocument } from "@workspace/pdf-reader/document"
import { PasswordException } from "pdfjs-dist"
import { convert } from "./convert"
import { slideSize, fit, jpegSize } from "./core/deck"
import * as deck from "./core/deck"
import { limit } from "./types"

vi.mock("pdfjs-dist", () => ({
  OPS: {},
  AnnotationMode: { ENABLE: 1 },
  PasswordException: class extends Error {},
}))
vi.mock("@workspace/pdf-reader/document", () => ({ openPdfDocument: vi.fn() }))
const { addImage, write } = vi.hoisted(() => ({
  addImage: vi.fn(),
  write: vi.fn(),
}))
vi.mock("pptxgenjs", () => ({
  default: class {
    defineLayout = vi.fn()
    addSlide() {
      return { addImage }
    }
    write = write
  },
}))
afterEach(() => {
  vi.restoreAllMocks()
  vi.resetAllMocks()
})
test("contains mixed page orientations and limits extreme sizes", () => {
  expect(slideSize("wide", 1).height).toBeCloseTo(7.5)
  expect(slideSize("match", 10)).toEqual(slideSize("match", 5))
  expect(slideSize("match", 0.1)).toEqual(slideSize("match", 0.2))
  expect(fit({ width: 16, height: 9 }, 4, 3)).toEqual({
    x: 2,
    y: 0,
    w: 12,
    h: 9,
  })
  expect(fit({ width: 8, height: 10 }, 4, 2)).toEqual({
    x: 0,
    y: 3,
    w: 8,
    h: 4,
  })
  expect(
    ["AA==", "AAA=", "AAAA"].map((s) => jpegSize("data:image/jpeg;base64," + s))
  ).toEqual([1, 2, 3])
})
const jpeg = "data:image/jpeg;base64,AA=="
function setup(numPages = 2, password = false) {
  const controller = new AbortController()
  const cleanup = vi.fn(),
    cancel = vi.fn(),
    destroy = vi.fn(async () => {})
  const page = {
    cleanup,
    getViewport: ({ scale }: { scale: number }) => ({
      width: 10 * scale,
      height: 5 * scale,
    }),
    render: vi.fn(() => ({ cancel, promise: Promise.resolve() })),
  }
  const pdf = { numPages, getPage: async () => page }
  vi.mocked(openPdfDocument).mockReturnValue({
    promise: password
      ? Promise.reject(new PasswordException("password", 1))
      : Promise.resolve(pdf),
    destroy,
  } as unknown as ReturnType<typeof openPdfDocument>)
  const encode = vi
    .spyOn(HTMLCanvasElement.prototype, "toDataURL")
    .mockReturnValue(jpeg)
  const report = vi.fn()
  const run = () =>
    convert(
      new File(["data"], "test.pdf"),
      "match",
      controller.signal,
      report,
      (page, total) => page + "/" + total
    )
  return { run, controller, report, page, cleanup, destroy, cancel, encode }
}
test("packs one picture per page after releasing the PDF", async () => {
  const { run, report, cleanup, destroy } = setup()
  write.mockImplementation(async () => {
    expect(destroy).toHaveBeenCalledOnce()
    return new Blob(["pptx"])
  })
  const result = await run()
  expect(result.ratio).toBe(2)
  expect(result.images).toEqual([jpeg, jpeg])
  expect(addImage.mock.calls.map(([image]) => image.altText)).toEqual([
    "1/2",
    "2/2",
  ])
  expect(report.mock.calls.flat()).toEqual([
    { page: 1, total: 2 },
    { page: 2, total: 2 },
    "saving",
  ])
  expect(cleanup).toHaveBeenCalledTimes(2)
})
test("rejects protected, empty, oversized and unrenderable documents", async () => {
  await expect(setup(2, true).run()).rejects.toMatchObject({
    code: "encrypted",
  })
  await expect(setup(0).run()).rejects.toMatchObject({ code: "invalid" })
  await expect(setup(101).run()).rejects.toMatchObject({ code: "limit" })
  const { encode, run } = setup()
  encode.mockReturnValueOnce(jpeg).mockReturnValueOnce("data:,")
  await expect(run()).rejects.toMatchObject({ code: "pageError", page: 2 })
  vi.spyOn(deck, "jpegSize").mockReturnValue(limit)
  await expect(setup().run()).rejects.toMatchObject({ code: "limit" })
  expect(write).not.toHaveBeenCalled()
})
test("interrupts active renders and cleans up", async () => {
  const { controller, page, cancel, cleanup, destroy, run } = setup()
  page.render.mockImplementation(() => ({
    cancel,
    promise: Promise.resolve().then(() => controller.abort()),
  }))
  await expect(run()).rejects.toMatchObject({ name: "AbortError" })
  expect(cancel).toHaveBeenCalledOnce()
  expect(cleanup).toHaveBeenCalledOnce()
  expect(destroy).toHaveBeenCalledOnce()
})
