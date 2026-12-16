import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Generator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const tool = <Generator messages={m} />
const button = (name: string) => screen.getByRole("button", { name })
const css = () => screen.getByRole("code").textContent

test("copies the preview, edits the closing edge and restores the preset", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(tool)
  fireEvent.click(button(m.triangle))
  const original = "clip-path: polygon(50% 0%, 100% 100%, 0% 100%);"
  expect(css()).toBe(original)
  expect(button(m.remove)).toHaveProperty("disabled", true)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "2" } })
  fireEvent.click(button(m.add))
  expect(css()).toContain("0% 100%, 25% 50%")
  fireEvent.change(screen.getByRole("slider", { name: "X" }), {
    target: { value: "10.5" },
  })
  fireEvent.change(screen.getByRole("slider", { name: "Y" }), {
    target: { value: "65" },
  })
  expect(css()).toContain("10.5% 65%")
  fireEvent.click(button(m.copy))
  expect(writeText).toHaveBeenCalledWith(css())
  fireEvent.click(button(m.remove))
  expect(css()).toBe(original)
  expect(screen.getByRole("combobox")).toHaveProperty("value", "2")
  fireEvent.click(button("Point 1"))
  fireEvent.click(button(m.add))
  expect(css()).toContain("75% 50%")
  fireEvent.click(button(m.triangle))
  expect(css()).toBe(original)
})
test("moves a focused point and clamps at the edges", () => {
  render(tool)
  const point = button("Point 2")
  fireEvent.focus(point)
  expect(point.getAttribute("aria-pressed")).toBe("false")
  for (const key of ["altKey", "ctrlKey", "metaKey"]) {
    expect(fireEvent.keyDown(point, { key: "ArrowRight", [key]: true })).toBe(
      true
    )
  }
  for (const key of ["Tab", "ArrowRight", "ArrowUp", "ArrowDown"])
    fireEvent.keyDown(point, { key })
  fireEvent.focus(button("Point 3"))
  expect(css()).toContain("76% 1%")
  expect(point.getAttribute("aria-pressed")).toBe("true")
})
test("keeps grab offset and restricts captured drags to the preview", () => {
  render(tool)
  const handle = button("Point 1")
  const capture = vi.fn()
  Object.defineProperties(handle, {
    getBoundingClientRect: {
      value: () => ({ left: 32, top: -18, width: 36, height: 36 }),
    },
    setPointerCapture: { value: capture },
    hasPointerCapture: { value: () => capture.mock.calls.length > 0 },
  })
  Object.defineProperty(handle.parentElement, "getBoundingClientRect", {
    value: () => ({ left: 0, top: 0, width: 200, height: 200 }),
  })
  const pointer = {
    pointerId: 1,
    isPrimary: true,
    button: 0,
    clientX: 53,
    clientY: 4,
  }
  fireEvent.pointerDown(handle, { ...pointer, button: 2 })
  fireEvent.pointerMove(handle, pointer)
  expect(capture).not.toHaveBeenCalled()
  fireEvent.pointerDown(handle, pointer)
  fireEvent.pointerMove(handle, { ...pointer, clientX: 103, clientY: 54 })
  expect(css()).toContain("50% 25%")
  fireEvent.pointerMove(handle, { ...pointer, clientX: 250, clientY: -40 })
  expect(css()).toContain("polygon(100% 0%")
})

test("can separate coincident points with the selector and slider", () => {
  render(tool)
  const x = screen.getByRole("slider", { name: "X" })
  fireEvent.change(x, { target: { value: "75" } })
  expect(css()).toContain("75% 0%, 75% 0%")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } })
  fireEvent.change(x, { target: { value: "90" } })
  expect(css()).toContain("75% 0%, 90% 0%")
})
