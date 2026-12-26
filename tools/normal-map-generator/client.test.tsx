import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import NormalMapGenerator from "./client"
import { normalRows } from "./core/normal"
import m from "./messages/en.json"

function pixels(width: number, values: number[]) {
  return {
    width,
    height: values.length / (4 * width),
    data: Uint8ClampedArray.from(values),
  } as ImageData
}

const defaults = { directX: false, invert: false, wrap: false }

function renderGray(width: number, values: number[], settings = defaults) {
  const source = pixels(
    width,
    values.flatMap((v) => [v, v, v, 255])
  )
  const output = pixels(width, Array(values.length * 4).fill(0))
  normalRows(source, 2, settings)(output, 0)
  return [...output.data]
}

test("flat pixels and one-pixel textures face outward", () => {
  expect(renderGray(1, [40])).toEqual([128, 128, 255, 255])
  expect(renderGray(1, [230], { ...defaults, wrap: true })).toEqual([
    128, 128, 255, 255,
  ])
})
test("rising height along X tilts the normal left and wraps opposite neighbors", () => {
  const row = renderGray(3, [0, 128, 255])
  expect(row.slice(4, 8)).toEqual([37, 128, 218, 255])
  expect(row[0]).toBeLessThan(128)
  expect(
    renderGray(3, [0, 128, 255], { ...defaults, wrap: true })[0]
  ).toBeGreaterThan(128)
  expect(
    renderGray(3, [0, 128, 255], { ...defaults, invert: true }).slice(4, 8)
  ).toEqual([218, 128, 218, 255])
})
test("reads alpha over black and keeps gradients across strip boundaries", () => {
  const source = pixels(
    1,
    [255, 255, 255, 0, 128, 128, 128, 255, 255, 255, 255, 255]
  )
  for (const directX of [false, true]) {
    const write = normalRows(source, 2, { ...defaults, directX })
    const row = pixels(1, [0, 0, 0, 0])
    write(row, 0)
    write(row, 1)
    expect([...row.data]).toEqual([128, directX ? 37 : 218, 218, 255])
  }
  expect(
    renderGray(1, [0, 128, 255], { ...defaults, wrap: true })[1]
  ).toBeLessThan(128)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("switches conventions, previews flat normals and resets all controls", async () => {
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
  const { container } = render(<NormalMapGenerator lang="en" messages={m} />)
  const file = new File([], "photo.png", { type: "image/png" })
  file.arrayBuffer = async () =>
    Uint8Array.from(
      atob(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAACCAYAAACZgbYnAAAAEklEQVR4nGP4z8Dwn4GB4f9/ABH4A/3f152fAAAAAElFTkSuQmCC"
      ),
      (c) => c.charCodeAt(0)
    ).buffer
  const open = () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  open()
  const slider = await screen.findByRole("slider", { name: m.amount })
  const preview = () => [...put.mock.lastCall![0].data].slice(0, 4)
  await waitFor(() => expect(preview()[1]).toBeLessThan(128))
  const initial = preview()
  fireEvent.click(screen.getByText(m.original))
  const convention = screen.getByRole("combobox")
  fireEvent.change(convention, { target: { value: "dx" } })
  await waitFor(() => expect(preview()[1]).toBeGreaterThan(128))
  expect(
    screen
      .getByRole("button", { name: m.processed })
      .getAttribute("aria-pressed")
  ).toBe("true")
  fireEvent.click(screen.getByLabelText(m.invert))
  await waitFor(() => expect(preview()).toEqual(initial))
  fireEvent.click(screen.getByLabelText(m.wrap))
  await waitFor(() => expect(preview()).toEqual([128, 128, 255, 255]))
  fireEvent.click(screen.getByLabelText(m.wrap))
  fireEvent.change(slider, { target: { value: "0" } })
  await waitFor(() => expect(preview()).toEqual([128, 128, 255, 255]))
  fireEvent.click(screen.getByText(m.reset))
  await waitFor(() => expect(preview()).toEqual(initial))
  expect(convention).toHaveProperty("value", "gl")
  expect(screen.getByLabelText(m.invert)).toHaveProperty("checked", false)
  fireEvent.change(slider, { target: { value: "20" } })
  fireEvent.change(convention, { target: { value: "dx" } })
  fireEvent.click(screen.getByLabelText(m.wrap))
  open()
  await waitFor(() =>
    expect(screen.getByRole("combobox")).toHaveProperty("value", "gl")
  )
  expect(screen.getByRole("slider")).toHaveProperty("value", "8")
  expect(screen.getByLabelText(m.wrap)).toHaveProperty("checked", false)
  await waitFor(() => expect(preview()).toEqual(initial))
})
