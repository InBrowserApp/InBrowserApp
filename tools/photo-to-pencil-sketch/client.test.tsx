import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import PhotoToPencilSketch from "./client"
import { sketchRows } from "./core/sketch"
import m from "./messages/en.json"

function column(...values: number[]) {
  return {
    width: 1,
    height: values.length / 4,
    data: new Uint8ClampedArray(values),
  } as ImageData
}
test("shades the dark side of edges across strips and leaves white paper white", () => {
  const input = column(0, 0, 0, 255, 0, 0, 0, 255, 255, 255, 255, 255)
  const pixels = input.data.slice()
  const draw = sketchRows(input, 60)
  const out = column(0, 0, 0, 0)
  draw(out, 0)
  expect([...out.data]).toEqual([200, 200, 200, 255])
  draw(out, 1)
  expect([...out.data]).toEqual([0, 0, 0, 255])
  draw(out, 2)
  expect([...out.data]).toEqual([255, 255, 255, 255])
  expect(input.data).toEqual(pixels)
})
test("preserves alpha without letting hidden colors darken neighboring pixels", () => {
  const input = column(0, 0, 0, 128, 255, 255, 255, 0)
  const out = column(...input.data)
  sketchRows(input, 100)(out, 0)
  expect([...out.data]).toEqual([163, 163, 163, 128, 255, 255, 255, 0])
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
test("opens a photo, adjusts pencil darkness and resets", async () => {
  const src = column(255, 0, 0, 255, 0, 0, 255, 255)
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
    createImageData: () => column(...src.data),
  } as unknown as CanvasRenderingContext2D)
  const { container } = render(<PhotoToPencilSketch lang="en" messages={m} />)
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
  expect(slider.getAttribute("aria-valuetext")).toBe("60%")
  await waitFor(() => expect(put).toHaveBeenCalled())
  const pixels = () => (put.mock.lastCall![0] as ImageData).data
  const initial = pixels().slice()
  expect(initial[0]).toBeGreaterThan(initial[4]!)
  expect(initial[1]).toBe(initial[0])
  fireEvent.change(slider, { target: { value: "10" } })
  await waitFor(() => expect(pixels()[4]).toBeGreaterThan(initial[4]!))
  fireEvent.click(screen.getByText(m.reset))
  expect(slider).toHaveProperty("value", "60")
  await waitFor(() => expect(pixels()).toEqual(initial))
})
