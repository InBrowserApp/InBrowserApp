import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, test, vi } from "vitest"
import { palette } from "./core/palette"
import Generator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})
const ui = <Generator messages={m} />
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))

test("rotates primary colors on the HSL wheel and keeps the exact input", () => {
  expect(palette(" f00 ", "triadic")?.colors).toEqual([
    "#FF0000",
    "#00FF00",
    "#0000FF",
  ])
  expect(palette("#00f", "complementary")?.colors).toEqual([
    "#0000FF",
    "#FFFF00",
  ])
  expect(palette("#f00", "square")?.colors).toEqual([
    "#FF0000",
    "#80FF00",
    "#00FFFF",
    "#8000FF",
  ])
  expect(palette("#3366cc", "split")?.colors[0]).toBe("#3366CC")
})
test.each(["#000", "#fff", "#777", "#FEFEFE"])(
  "merges repeated hues and varies lightness for %s",
  (hex) => {
    expect(palette(hex, "analogous")?.merged).toBe(true)
    const mono = palette(hex, "mono")!
    expect(mono.colors).toContain(mono.base)
    expect(mono.colors).toHaveLength(5)
  }
)
test("copies one color, a list and matching CSS variables", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(ui)
  click(m.complementary)
  click(m.copy + " #CC9933")
  expect(writeText).toHaveBeenCalledWith("#CC9933")
  await screen.findByText(m.copied)
  click(m.copyHex)
  expect(writeText).toHaveBeenCalledWith("#3366CC\n#CC9933")
  click(m.copyCSS)
  expect(writeText).toHaveBeenCalledWith(
    ":root {\n  --color-1: #3366CC;\n  --color-2: #CC9933;\n}"
  )
})
test("removes stale results, accepts the picker, and can shuffle to a leading zero", () => {
  render(ui)
  fireEvent.change(screen.getByLabelText(m.base), {
    target: { value: "#12345z" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText(m.copyCSS)).toBeNull()
  fireEvent.change(screen.getByLabelText(m.picker), {
    target: { value: "#888888" },
  })
  expect(screen.getByText(m.merged)).toBeTruthy()
  click(m.mono)
  expect(screen.queryByText(m.merged)).toBeNull()
  vi.spyOn(Math, "random").mockReturnValue(1 / 0x1000000)
  click(m.random)
  expect(screen.getByLabelText(m.base)).toHaveProperty("value", "#000001")
})
test("keeps a short HEX code typed before hydration", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(ui)
  fireEvent.change(screen.getByLabelText(m.base), { target: { value: "#abc" } })
  render(ui, { container, hydrate: true })
  expect(screen.getByText("#AABBCC")).toBeTruthy()
})
test("keeps a native color selected before hydration", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(ui)
  fireEvent.change(screen.getByLabelText(m.picker), {
    target: { value: "#bd3456" },
  })
  render(ui, { container, hydrate: true })
  expect(screen.getByLabelText(m.base)).toHaveProperty("value", "#BD3456")
  expect(screen.getByText("#BD3456")).toBeTruthy()
})
