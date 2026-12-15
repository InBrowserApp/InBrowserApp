import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const button = (name: string) => screen.getByRole("button", { name })
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })

test("copies valid CSS, supports overshoot and clears invalid results", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} />)
  expect(screen.getByText("cubic-bezier(0.42, 0, 0.58, 1)")).toBeTruthy()
  fireEvent.click(button("ease-out"))
  edit("X1", "0,34")
  edit("Y1", "1.56")
  edit("Y2", "−.2")
  fireEvent.click(button(m.copy))
  expect(writeText).toHaveBeenCalledWith("cubic-bezier(0.34, 1.56, 0.58, -0.2)")
  for (const bad of ["", "-0.01", "1.1", "3px", "9".repeat(60)]) {
    edit("X2", bad)
    expect(screen.getByRole("alert").textContent).toBe(m.invalid)
    expect(button(m.copy)).toHaveProperty("disabled", true)
    expect(button(m.play)).toHaveProperty("disabled", true)
  }
  fireEvent.click(button("linear"))
  expect(screen.getByText("cubic-bezier(0, 0, 1, 1)")).toBeTruthy()
})

test("drags a control point in SVG coordinates and clamps to the plot", () => {
  render(<Calculator messages={m} />)
  const plot = screen.getByRole("img", { name: m.curve })
  const handle = plot.querySelector('circle[fill="transparent"]')!
  const captured = vi.fn(() => false)
  Object.defineProperties(handle, {
    getScreenCTM: { value: () => new DOMMatrix() },
    setPointerCapture: { value: () => captured.mockReturnValue(true) },
    hasPointerCapture: { value: captured },
  })
  fireEvent.pointerMove(handle, { pointerId: 1, clientX: 180, clientY: 10 })
  expect(screen.getByLabelText("X1")).toHaveProperty("value", "0.42")
  fireEvent.pointerDown(handle, { pointerId: 1 })
  fireEvent.pointerMove(handle, { pointerId: 1, clientX: 182, clientY: 10 })
  expect(screen.getByText("cubic-bezier(0.5, 1.6, 0.58, 1)")).toBeTruthy()
  fireEvent.pointerMove(handle, { pointerId: 1, clientX: 370, clientY: 320 })
  expect(screen.getByText("cubic-bezier(1, -0.6, 0.58, 1)")).toBeTruthy()
  fireEvent.lostPointerCapture(handle)
  edit("Y1", "3")
  fireEvent.pointerDown(handle, { pointerId: 2 })
  fireEvent.pointerMove(handle, { pointerId: 2, clientX: 80, clientY: 90 })
  fireEvent.pointerMove(handle, { pointerId: 2, clientX: 90, clientY: 90 })
  expect(screen.getByLabelText("Y1")).toHaveProperty("value", "2.1")
  fireEvent.lostPointerCapture(handle)
})

test("restarts a matched pair of previews only on request", () => {
  const { container } = render(<Calculator messages={m} />)
  const animate = vi.fn()
  const cancel = vi.fn()
  for (const node of container.querySelectorAll("[data-runner]"))
    Object.assign(node, { animate, getAnimations: () => [{ cancel }] })
  fireEvent.click(button(m.play))
  expect(cancel).toHaveBeenCalledTimes(2)
  expect(animate.mock.calls.map((call) => call[1].easing)).toEqual([
    "cubic-bezier(0.42, 0, 0.58, 1)",
    "linear",
  ])
})

test("respects coordinates edited before hydration", () => {
  const tool = <Calculator messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(tool)
  edit("Y2", "0")
  render(tool, { container, hydrate: true })
  expect(screen.getByText("cubic-bezier(0.42, 0, 0.58, 0)")).toBeTruthy()
})
