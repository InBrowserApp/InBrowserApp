import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import UnitCircle from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("selects a reference angle and copies the new values", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<UnitCircle lang="en" messages={m} />)
  const slider = screen.getByRole("slider")
  slider.scrollIntoView = vi.fn()
  fireEvent.click(screen.getByRole("button", { name: "90°" }))
  expect(document.activeElement).toBe(slider)
  expect(slider).toHaveProperty("value", "90")
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("tan θ = Undefined")
  )
  fireEvent.change(slider, { target: { value: "360" } })
  expect(screen.getByText("(1, 0)")).toBeTruthy()
  fireEvent.change(slider, { target: { value: "0" } })
  expect(slider).toHaveProperty("value", "0")
})
test("drags the point and ignores the center", () => {
  render(<UnitCircle lang="de" messages={m} />)
  const svg = screen.getByRole("img")
  const slider = screen.getByRole("slider")
  svg.setPointerCapture = vi.fn()
  fireEvent.pointerDown(svg, { button: 2, isPrimary: true })
  fireEvent.pointerDown(svg.querySelector("[data-degree='45']")!, {
    button: 0,
    isPrimary: true,
  })
  expect(slider).toHaveProperty("value", "45")
  svg.hasPointerCapture = () => false
  fireEvent.pointerMove(svg, { clientX: 0, clientY: 0 })
  svg.hasPointerCapture = () => true
  vi.spyOn(svg, "getBoundingClientRect").mockReturnValue({
    left: 0,
    top: 0,
    width: 400,
    height: 400,
  } as DOMRect)
  fireEvent.pointerDown(svg, {
    button: 0,
    isPrimary: true,
    clientX: 200,
    clientY: 55,
  })
  expect(slider).toHaveProperty("value", "90")
  fireEvent.pointerMove(svg, { clientX: 200, clientY: 200 })
  expect(slider).toHaveProperty("value", "90")
  fireEvent.pointerMove(svg, { clientX: 55, clientY: 200 })
  expect(slider).toHaveProperty("value", "180")
})
