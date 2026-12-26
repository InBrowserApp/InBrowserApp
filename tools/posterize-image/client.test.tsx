import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import PosterizeImage from "./client"
import { posterizeRows } from "./core/posterize"
import m from "./messages/en.json"

function pixels(width: number, values: number[]) {
  return {
    width,
    height: values.length / (4 * width),
    data: Uint8ClampedArray.from(values),
  } as ImageData
}

test("maps each RGB channel independently, preserving alpha and the source", () => {
  const source = pixels(1, [60, 150, 220, 255, 42, 43, 128, 93])
  const write = posterizeRows(source, 4)
  const row = pixels(1, [0, 0, 0, 0])
  write(row, 0)
  expect([...row.data]).toEqual([85, 170, 255, 255])
  write(row, 1)
  expect([...row.data]).toEqual([0, 85, 170, 93])
  expect([...source.data]).toEqual([60, 150, 220, 255, 42, 43, 128, 93])
})

test("every supported setting produces the requested number of ordered levels and keeps both endpoints", () => {
  const ramp = Array.from({ length: 256 }, (_, i) => [i, i, i, i]).flat()
  const source = pixels(256, ramp)
  for (let levels = 2; levels <= 32; levels++) {
    const out = pixels(256, Array(ramp.length).fill(0))
    posterizeRows(source, levels)(out, 0)
    const red = out.data.filter((_, i) => i % 4 === 0)
    expect([...new Set(red)]).toEqual(
      Array.from({ length: levels }, (_, i) =>
        Math.round((255 * i) / (levels - 1))
      )
    )
    expect(out.data.filter((_, i) => i % 4 === 3)).toEqual(
      Uint8ClampedArray.from({ length: 256 }, (_, i) => i)
    )
  }
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("the minimum is two levels and resetting restores the four-level preview", async () => {
  const put = vi.fn()
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn().mockResolvedValue({ width: 1, height: 2, close: vi.fn() })
  )
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    getImageData: () => pixels(1, [127, 128, 200, 255, 255, 255, 255, 0]),
    putImageData: put,
    drawImage: vi.fn(),
    fillRect: vi.fn(),
    clearRect: vi.fn(),
    createImageData: () => pixels(1, Array(8).fill(0)),
  } as unknown as CanvasRenderingContext2D)
  const { container } = render(<PosterizeImage lang="en" messages={m} />)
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
  expect(slider).toHaveProperty("min", "2")
  const preview = () => [...put.mock.lastCall![0].data].slice(0, 4)
  await waitFor(() => expect(preview()).toEqual([85, 170, 170, 255]))
  fireEvent.change(slider, { target: { value: "2" } })
  await waitFor(() => expect(preview()).toEqual([0, 255, 255, 255]))
  fireEvent.click(screen.getByText(m.reset))
  await waitFor(() => expect(preview()).toEqual([85, 170, 170, 255]))
})
