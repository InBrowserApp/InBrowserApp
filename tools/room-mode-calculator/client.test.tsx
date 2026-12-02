import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import RoomModeCalculator from "./client"
import messages from "./messages/en.json"

const puts = vi.fn()
beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    createImageData: (width: number, height: number) => ({
      data: new Uint8ClampedArray(width * height * 4),
    }),
    putImageData: puts,
  } as unknown as CanvasRenderingContext2D)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

function setup() {
  return render(<RoomModeCalculator language="en" messages={messages} />)
}

it("starts from the lowest mode, reads a selected vertical mode, and updates its section", () => {
  setup()
  expect(screen.getAllByRole("radio")).toHaveLength(24)
  const lowest = screen.getByRole("radio", {
    name: /28.6 Hz.*Axial/,
  }) as HTMLInputElement
  expect(lowest.checked).toBe(true)
  const map = () => screen.getByRole("img", { name: /Pressure map for mode/ })
  expect(map().getAttribute("aria-label")).toBe(
    "Pressure map for mode (1, 0, 0) at 28.6 Hz"
  )
  const vertical = screen.getByRole("radio", { name: /63.5 Hz.*\(0, 0, 1\)/ })
  fireEvent.click(vertical)
  expect(map().getAttribute("aria-label")).toBe(
    "Pressure map for mode (0, 0, 1) at 63.5 Hz"
  )
  const pixel = () => Array.from(puts.mock.lastCall![0].data.slice(0, 4))
  expect(pixel()).toEqual([235, 245, 253, 255])
  expect(screen.getByRole("status").textContent).toBe(messages.nodalSlice)
  fireEvent.change(screen.getByRole("slider", { name: messages.slice }), {
    target: { value: "0" },
  })
  expect(pixel()).toEqual([19, 76, 143, 255])
  expect(screen.queryByRole("status")).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: messages.front }))
  expect(screen.getByRole("slider").getAttribute("aria-valuetext")).toBe(
    "Width 0 m (0%)"
  )
})

it("keeps equivalent units and restores the result after a missing dimension", () => {
  setup()
  const input = screen.getByRole("textbox", {
    name: messages.length,
  }) as HTMLInputElement
  fireEvent.change(screen.getByRole("combobox", { name: messages.units }), {
    target: { value: "ft" },
  })
  expect(Number(input.value)).toBeCloseTo(19.685, 3)
  expect(screen.getByRole("radio", { name: /28.6 Hz.*Axial/ })).toBeDefined()
  fireEvent.change(screen.getByRole("combobox", { name: messages.units }), {
    target: { value: "m" },
  })
  expect(input.value).toBe("6")
  fireEvent.change(screen.getByRole("combobox", { name: messages.units }), {
    target: { value: "ft" },
  })
  fireEvent.change(input, { target: { value: "" } })
  expect(screen.getByRole("status").textContent).toBe(messages.dimensionsError)
  expect(screen.queryByRole("img")).toBeNull()
  fireEvent.change(screen.getByRole("combobox", { name: messages.units }), {
    target: { value: "m" },
  })
  expect(input.value).toBe("")
  fireEvent.change(screen.getByRole("combobox", { name: messages.units }), {
    target: { value: "ft" },
  })
  fireEvent.change(input, { target: { value: "10" } })
  expect(screen.queryByRole("status")).toBeNull()
  expect(screen.getByRole("img").getAttribute("aria-label")).toMatch(/42.9 Hz$/)
})
