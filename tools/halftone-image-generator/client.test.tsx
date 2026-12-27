import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import HalftoneImageGenerator from "./client"
import { defaults, halftoneRows } from "./core/halftone"
import m from "./messages/en.json"

function pixels(width: number, height: number, rgba = [0, 0, 0, 0]) {
  const data = new Uint8ClampedArray(width * height * 4)
  for (let i = 0; i < data.length; i += 4) data.set(rgba, i)
  return { width, height, data } as ImageData
}
test("fills from the center, giving pixels at the same radius equal coverage", () => {
  const source = pixels(4, 4, [128, 128, 128, 255])
  const out = pixels(4, 4)
  halftoneRows(source, 4, defaults)(out, 0)
  expect(Array.from(out.data.filter((_, i) => i % 4 === 0))).toEqual([
    255, 129, 129, 255, 129, 0, 0, 129, 129, 0, 0, 129, 255, 129, 129, 255,
  ])
})
test("maps shadow, highlight and transparency to the selected colors in tiny cells", () => {
  const colors = { ink: "#203040", paper: "#a0b0c0" }
  for (const [pixel, expected] of [
    [
      [0, 0, 0, 255],
      [32, 48, 64, 255],
    ],
    [
      [255, 255, 255, 255],
      [160, 176, 192, 255],
    ],
    [
      [0, 0, 0, 0],
      [160, 176, 192, 255],
    ],
    [
      [0, 0, 0, 128],
      [96, 112, 128, 255],
    ],
  ] as const) {
    const out = pixels(1, 1)
    halftoneRows(pixels(1, 1, [...pixel]), 48, colors)(out, 0)
    expect([...out.data]).toEqual(expected)
  }
})
test("shares ink over a mixed cell without preserving source alpha", () => {
  const source = pixels(4, 4)
  source.data[3] = 255
  const out = pixels(4, 4)
  halftoneRows(source, 4, defaults)(out, 0)
  // One black pixel worth of ink is shared by four equally central pixels.
  const expected = pixels(4, 4, [255, 255, 255, 255])
  for (const i of [5, 6, 9, 10]) expected.data.set([191, 191, 191, 255], i * 4)
  expect(out.data).toEqual(expected.data)
})
test("respects cell boundaries, partial cells and strips through the middle of dots", () => {
  const source = pixels(13, 11)
  source.data.forEach((_, i) => (source.data[i] = (i * 71) % 256))
  const before = source.data.slice()
  for (const spacing of [4, 5, 12, 48]) {
    const whole = pixels(13, 11)
    halftoneRows(source, spacing, defaults)(whole, 0)
    const draw = halftoneRows(source, spacing, defaults)
    for (let top = 0; top < 11; top++) {
      const row = pixels(13, 1)
      draw(row, top)
      expect(row.data).toEqual(whole.data.slice(top * 52, (top + 1) * 52))
    }
  }
  expect(source.data).toEqual(before)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("resets ink, paper and pitch together", async () => {
  const put = vi.fn()
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn().mockResolvedValue({ width: 1, height: 2, close: vi.fn() })
  )
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    getImageData: () => pixels(1, 2, [0, 0, 0, 255]),
    putImageData: put,
    drawImage: vi.fn(),
    fillRect: vi.fn(),
    clearRect: vi.fn(),
    createImageData: () => pixels(1, 2),
  } as unknown as CanvasRenderingContext2D)
  const { container } = render(
    <HalftoneImageGenerator lang="en" messages={m} />
  )
  const file = new File([], "photo.png", { type: "image/png" })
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

  const ink = screen.getByLabelText(m.ink)
  const paper = screen.getByLabelText(m.paper)
  const first = () => [...put.mock.lastCall![0].data].slice(0, 4)
  await waitFor(() => expect(first()).toEqual([0, 0, 0, 255]))
  fireEvent.change(slider, { target: { value: "24" } })
  fireEvent.change(paper, { target: { value: "#ffeedd" } })
  fireEvent.change(ink, { target: { value: "#ff0088" } })
  await waitFor(() => expect(first()).toEqual([255, 0, 136, 255]))
  fireEvent.click(screen.getByText(m.reset))
  expect(slider).toHaveProperty("value", "12")
  expect(paper).toHaveProperty("value", "#ffffff")
  expect(ink).toHaveProperty("value", "#000000")
  await waitFor(() => expect(first()).toEqual([0, 0, 0, 255]))
})
