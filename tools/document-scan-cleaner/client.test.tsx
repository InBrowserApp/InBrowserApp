import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import DocumentScanCleaner from "./client"
import m from "./messages/en.json"
import { afterEach, expect, test, vi } from "vitest"
import { cleanRows } from "./core/clean"

function image(width: number, height: number, values?: number[]) {
  return {
    width,
    height,
    data: values
      ? new Uint8ClampedArray(values)
      : new Uint8ClampedArray(width * height * 4),
  } as ImageData
}

function grayValues(output: ImageData) {
  return [...output.data].filter((_, i) => i % 4 === 0)
}

test("keeps dark strokes on shaded and bright paper, including the corners", () => {
  const pixels = Array.from({ length: 100 }, (_, i) =>
    [0, 18, 75, 99].includes(i) ? 12 : 95 + i
  )
  const src = image(
    100,
    1,
    pixels.flatMap((x) => [x, x, x, 255])
  )
  const out = image(100, 1)
  cleanRows(src, 50)(out, 0)
  expect(grayValues(out)).toEqual(pixels.map((v) => (v === 12 ? 0 : 255)))
  expect(src.data[4]).toBe(96)
})
test("flattens transparency over white and keeps solid black", () => {
  const out = image(1, 1)
  for (const alpha of [0, 255]) {
    cleanRows(image(1, 1, [0, 0, 0, alpha]), 0)(out, 0)
    expect([...out.data]).toEqual(alpha ? [0, 0, 0, 255] : [255, 255, 255, 255])
  }
})
test("agrees with direct square averages across strip boundaries", () => {
  const w = 37,
    h = 45
  const luma = Array.from(
    { length: w * h },
    (_, i) => (i * 157 + i * i * 13) % 256
  )
  const src = image(
    w,
    h,
    luma.flatMap((v) => [v, v, v, 255])
  )
  for (const sensitivity of [0, 50, 100]) {
    const run = cleanRows(src, sensitivity)
    const actual: number[] = []
    for (let top = 0; top < h; top += 5) {
      const strip = image(w, 5)
      run(strip, top)
      actual.push(...grayValues(strip))
    }
    const expected = luma.map((v, i) => {
      const x = i % w,
        y = Math.floor(i / w)
      let sum = 0,
        n = 0
      for (let r = Math.max(y - 8, 0); r <= Math.min(y + 8, h - 1); r++) {
        for (let c = Math.max(x - 8, 0); c <= Math.min(x + 8, w - 1); c++) {
          sum += luma[r * w + c]!
          n++
        }
      }
      return v < 36 || v * n * 100 < sum * (70 + 0.28 * sensitivity) ? 0 : 255
    })
    expect(actual).toEqual(expected)
  }
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
test("higher sensitivity brings back faint strokes and reset restores the initial preview", async () => {
  const src = image(1, 2, [255, 255, 255, 255, 220, 220, 220, 255])
  const put = vi.fn()
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn().mockResolvedValue({ width: 1, height: 2, close: vi.fn() })
  )
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    getImageData: () => src,
    putImageData: put,
    drawImage: vi.fn(),
    fillRect: vi.fn(),
    clearRect: vi.fn(),
    createImageData: () => image(1, 2),
  } as unknown as CanvasRenderingContext2D)
  const { container } = render(<DocumentScanCleaner lang="en" messages={m} />)
  const file = new File([], "image.png", { type: "image/png" })
  // PNG signature and dimensions for the mocked 1 × 2 bitmap.
  file.arrayBuffer = async () =>
    Uint8Array.from(
      atob(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAACCAYAAACZgbYnAAAAEklEQVR4nGP4z8Dwn4GB4f9/ABH4A/3f152fAAAAAElFTkSuQmCC"
      ),
      (c) => c.charCodeAt(0)
    ).buffer
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [file] },
  })
  const slider = await screen.findByRole("slider", { name: m.amount })
  const preview = () => put.mock.lastCall?.[0].data[4]
  await waitFor(() => expect(preview()).toBe(255))
  fireEvent.change(slider, { target: { value: "100" } })
  await waitFor(() => expect(preview()).toBe(0))
  fireEvent.click(screen.getByText(m.reset))
  await waitFor(() => expect(preview()).toBe(255))
})
