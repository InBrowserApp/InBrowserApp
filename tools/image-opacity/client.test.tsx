import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import ImageOpacity from "./client"
import { opacityRows } from "./core/opacity"
import m from "./messages/en.json"

function column(...values: number[]) {
  return {
    width: 1,
    height: values.length / 4,
    data: new Uint8ClampedArray(values),
  } as ImageData
}
test("scales alpha in the requested rows without changing source pixels or RGB", () => {
  const source = column(255, 0, 0, 255, 1, 2, 3, 128, 21, 22, 23, 0, 4, 5, 6, 1)
  const write = opacityRows(source, 50)
  const out = column(...new Uint8ClampedArray(12))
  write(out, 1)
  expect([...out.data]).toEqual([1, 2, 3, 64, 21, 22, 23, 0, 4, 5, 6, 1])
  expect(source.data[7]).toBe(128)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
test("opens a photo, changes opacity, restores original pixels and resets", async () => {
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
  const { container } = render(<ImageOpacity lang="en" messages={m} />)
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
  expect(slider.getAttribute("aria-valuetext")).toBe("50%")
  fireEvent.change(slider, { target: { value: "25" } })
  await waitFor(() =>
    expect(put).toHaveBeenLastCalledWith(
      column(255, 0, 0, 64, 0, 0, 255, 64),
      0,
      0
    )
  )
  fireEvent.change(slider, { target: { value: "0" } })
  await waitFor(() =>
    expect(put).toHaveBeenLastCalledWith(
      column(255, 0, 0, 0, 0, 0, 255, 0),
      0,
      0
    )
  )
  fireEvent.change(slider, { target: { value: "100" } })
  await waitFor(() => expect(put).toHaveBeenLastCalledWith(src, 0, 0))
  fireEvent.click(screen.getByText(m.reset))
  expect(slider).toHaveProperty("value", "50")
})
