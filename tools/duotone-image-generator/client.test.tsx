import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import DuotoneImageGenerator from "./client"
import { duotoneRows } from "./core/duotone"
import m from "./messages/en.json"

function pixels(width: number, values: number[]) {
  return {
    width,
    height: values.length / (4 * width),
    data: Uint8ClampedArray.from(values),
  } as ImageData
}

const mono = { shadow: "#000000", highlight: "#ffffff" }
test("maps black and white to endpoints across strips and preserves alpha", () => {
  const image = pixels(1, [0, 0, 0, 255, 255, 255, 255, 128, 127, 127, 127, 0])
  const output = pixels(1, [0, 0, 0, 0])
  const write = duotoneRows(image, 100, {
    shadow: "#ff0080",
    highlight: "#00ff80",
  })
  write(output, 0)
  expect([...output.data]).toEqual([255, 0, 128, 255])
  write(output, 1)
  expect([...output.data]).toEqual([0, 255, 128, 128])
  write(output, 2)
  expect([...output.data]).toEqual([128, 127, 128, 0])
  expect([...image.data]).toEqual([
    0, 0, 0, 255, 255, 255, 255, 128, 127, 127, 127, 0,
  ])
})
test("uses weighted RGB brightness and blends with the source", () => {
  const input = pixels(3, [255, 0, 0, 255, 0, 255, 0, 120, 0, 0, 255, 2])
  const out = pixels(3, Array(12).fill(0))
  duotoneRows(input, 100, mono)(out, 0)
  expect([...out.data]).toEqual([
    76, 76, 76, 255, 150, 150, 150, 120, 29, 29, 29, 2,
  ])
  duotoneRows(input, 50, mono)(out, 0)
  expect(Array.from(out.data.subarray(0, 4))).toEqual([166, 38, 38, 255])
  duotoneRows(input, 0, mono)(out, 0)
  expect(out.data).toEqual(input.data)
})
test("every neutral gray is preserved by a black to white ramp", () => {
  const image = pixels(
    256,
    Array.from({ length: 256 }, (_, v) => [v, v, v, v]).flat()
  )
  const out = pixels(256, Array(1024).fill(0))
  duotoneRows(image, 100, mono)(out, 0)
  expect(out.data).toEqual(image.data)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("reverses custom colors and resets both endpoints and strength", async () => {
  const put = vi.fn()
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn().mockResolvedValue({ width: 1, height: 2, close: vi.fn() })
  )
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    getImageData: () => pixels(1, [0, 0, 0, 255, 255, 255, 255, 0]),
    putImageData: put,
    drawImage: vi.fn(),
    fillRect: vi.fn(),
    clearRect: vi.fn(),
    createImageData: () => pixels(1, Array(8).fill(0)),
  } as unknown as CanvasRenderingContext2D)
  const { container } = render(<DuotoneImageGenerator lang="en" messages={m} />)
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

  const preview = () => [...put.mock.lastCall![0].data].slice(0, 4)
  await waitFor(() => expect(preview()).toEqual([35, 16, 79, 255]))
  fireEvent.change(screen.getByLabelText(m.shadow), {
    target: { value: "#ff0000" },
  })
  await waitFor(() => expect(preview()).toEqual([255, 0, 0, 255]))
  fireEvent.click(screen.getByRole("checkbox"))
  await waitFor(() => expect(preview()).toEqual([255, 187, 87, 255]))
  fireEvent.change(screen.getByLabelText(m.shadow), {
    target: { value: "#00ff00" },
  })
  await waitFor(() => expect(preview()).toEqual([0, 255, 0, 255]))
  fireEvent.click(screen.getByRole("checkbox"))
  await waitFor(() => expect(preview()).toEqual([255, 0, 0, 255]))
  expect(screen.getByLabelText(m.highlight)).toHaveProperty("value", "#00ff00")
  fireEvent.change(slider, { target: { value: "0" } })
  await waitFor(() => expect(preview()).toEqual([0, 0, 0, 255]))
  fireEvent.click(screen.getByText(m.reset))
  await waitFor(() => expect(preview()).toEqual([35, 16, 79, 255]))
  expect(screen.getByRole("checkbox")).toHaveProperty("checked", false)
})
