import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import ImageDithering from "./client"
import m from "./messages/en.json"
import { afterEach, expect, test, vi } from "vitest"
import { ditherRows } from "./core/dither"

function image(width: number, height: number, values?: number[]) {
  return {
    width,
    height,
    data: values
      ? new Uint8ClampedArray(values)
      : new Uint8ClampedArray(width * height * 4),
  } as ImageData
}

test("thresholds luma over white even at zero strength", () => {
  const source = image(
    5,
    1,
    [255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 0, 0, 0, 0, 0, 127, 0, 0, 0, 128]
  )
  const output = image(5, 1)
  ditherRows(source, 0)(output, 0)
  expect([...output.data]).toEqual([
    0, 0, 0, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 0,
    0, 0, 255,
  ])
})
test("diffuses midtone error horizontally and into successive strips", () => {
  const source = image(4, 2, Array(8).fill([128, 128, 128, 255]).flat())
  const write = ditherRows(source, 100)
  const output = image(4, 1)
  write(output, 0)
  expect([...output.data].filter((_, i) => i % 4 === 0)).toEqual([
    255, 0, 255, 0,
  ])
  write(output, 1)
  expect([...output.data].filter((_, i) => i % 4 === 0)).toEqual([
    0, 255, 0, 255,
  ])
  const all = image(4, 2)
  ditherRows(source, 100)(all, 0)
  expect(all.data.slice(16)).toEqual(output.data)
  expect(source.data[0]).toBe(128)
})
test("discards off-edge error on one-pixel-wide images", () => {
  const source = image(
    1,
    3,
    [100, 100, 100, 255, 100, 100, 100, 255, 140, 140, 140, 255]
  )
  const out = image(1, 3)
  ditherRows(source, 100)(out, 0)
  expect([...out.data].filter((_, i) => i % 4 === 0)).toEqual([0, 255, 0])
  ditherRows(source, 50)(out, 0)
  expect([...out.data].filter((_, i) => i % 4 === 0)).toEqual([0, 0, 255])
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
test("zero strength still thresholds the image and reset restores diffusion", async () => {
  const src = image(1, 2, [100, 100, 100, 255, 100, 100, 100, 255])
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
  const { container } = render(<ImageDithering lang="en" messages={m} />)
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
  fireEvent.change(slider, { target: { value: "0" } })
  await waitFor(() => expect(preview()).toBe(0))
  fireEvent.click(screen.getByText(m.reset))
  await waitFor(() => expect(preview()).toBe(255))
})
