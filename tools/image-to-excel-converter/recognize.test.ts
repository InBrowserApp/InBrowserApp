import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { recognizeTable } from "./recognize"

const { recognize, withWorker } = vi.hoisted(() => {
  const recognize = vi.fn()
  return {
    recognize,
    withWorker: vi.fn(
      (
        _language,
        _english,
        _signal,
        _progress,
        run: (worker: { recognize: typeof recognize }) => unknown
      ) => run({ recognize })
    ),
  }
})
vi.mock("@workspace/ocr-models/worker", () => ({ withOcrWorker: withWorker }))

const close = vi.fn()
const file = new File(["test"], "table.png", { type: "image/png" })

beforeEach(() => {
  vi.clearAllMocks()
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn().mockResolvedValue({ width: 30, height: 30, close })
  )
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    fillRect: vi.fn(),
    drawImage: vi.fn(),
    getImageData: () => ({
      width: 30,
      height: 30,
      data: new Uint8ClampedArray(30 * 30 * 4).fill(255),
    }),
  } as unknown as CanvasRenderingContext2D)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

it("requests OCR word positions and forwards the correct language and progress", async () => {
  recognize.mockResolvedValue({
    data: {
      blocks: [
        {
          paragraphs: [
            {
              lines: [
                {
                  baseline: { x0: 10, x1: 27, y0: 16, y1: 16 },
                  words: [
                    {
                      text: " 12.50 ",
                      bbox: { x0: 10, x1: 27, y0: 5, y1: 16 },
                    },
                    { text: " " },
                  ],
                },
                {
                  baseline: { x0: 27, x1: 27, y0: 16, y1: 28 },
                  words: [],
                },
              ],
            },
          ],
        },
      ],
    },
  })
  const { signal } = new AbortController()
  const progress = vi.fn()
  await expect(
    recognizeTable(file, "chi_sim", signal, progress)
  ).resolves.toEqual([["12.50"]])
  expect(withWorker).toHaveBeenCalledWith(
    "chi_sim",
    true,
    signal,
    progress,
    expect.any(Function)
  )
  expect(recognize).toHaveBeenCalledWith(
    expect.any(HTMLCanvasElement),
    {},
    { blocks: true, text: false }
  )
  expect(close).toHaveBeenCalledOnce()
})

it("handles an image with no OCR tokens", async () => {
  recognize.mockResolvedValue({ data: { blocks: null } })
  await expect(
    recognizeTable(file, "eng", new AbortController().signal, vi.fn())
  ).resolves.toEqual([])
})

it("does not launch an OCR worker for a superseded image", async () => {
  await expect(
    recognizeTable(file, "eng", AbortSignal.abort(), vi.fn())
  ).rejects.toMatchObject({ name: "AbortError" })
  expect(withWorker).not.toHaveBeenCalled()
  expect(close).toHaveBeenCalledOnce()
})
