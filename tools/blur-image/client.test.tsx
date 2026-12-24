import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import BlurImage from "./client"
import { blurRows } from "./core/blur"
import m from "./messages/en.json"

function column(...values: number[]) {
  return {
    width: 1,
    height: values.length / 4,
    data: new Uint8ClampedArray(values),
  } as ImageData
}
test("looks across strip boundaries and replicates only the image edge", () => {
  const source = column(
    0,
    0,
    0,
    255,
    90,
    60,
    30,
    255,
    0,
    0,
    0,
    255,
    240,
    120,
    90,
    255
  )
  const strip = column(0, 0, 0, 0)
  const write = blurRows(source, 1)
  for (const expected of [
    [30, 20, 10],
    [30, 20, 10],
    [110, 60, 40],
    [160, 80, 60],
  ]) {
    write(strip)
    expect([...strip.data]).toEqual([...expected, 255])
  }
})
test("spreads opacity without exposing the colors of fully transparent pixels", () => {
  const source = column(255, 0, 0, 255, 0, 255, 255, 0)
  const out = column(...source.data)
  blurRows(source, 1)(out)
  expect([...out.data]).toEqual([255, 0, 0, 170, 255, 0, 0, 85])
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
test("opens a photo, changes the radius, restores original pixels and resets", async () => {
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
  const { container } = render(<BlurImage lang="en" messages={m} />)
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
  expect(slider.getAttribute("aria-valuetext")).toBe("12 px")
  fireEvent.change(slider, { target: { value: "1" } })
  await waitFor(() =>
    expect(put).toHaveBeenLastCalledWith(
      column(170, 0, 85, 255, 85, 0, 170, 255),
      0,
      0
    )
  )
  fireEvent.change(slider, { target: { value: "0" } })
  await waitFor(() => expect(put).toHaveBeenLastCalledWith(src, 0, 0))
  fireEvent.click(screen.getByText(m.reset))
  expect(slider).toHaveProperty("value", "12")
})
