import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Tool from "./client"
import { background, hex, initial, patterns } from "./core/pattern"
import m from "./messages/en.json"

afterEach(cleanup)
test("accepts hex only and leaves transparent gaps independent of the paper", () => {
  expect(hex(" #AbC ")).toBe("#AAbbCC")
  expect(hex("123456")).toBe("#123456")
  for (const ink of [
    "abcd",
    "###ccc",
    "#000; color:red",
    "url(https://example.org)",
    "",
  ]) {
    expect(background({ ...initial, ink })).toBe("")
  }
  const paper = "invalid"
  expect(background({ ...initial, paper })).toBe("")
  expect(background({ ...initial, paper, transparent: true })).toMatch(
    /transparent$/
  )
})
test("keeps the checker square size distinct from the two-square tile", () => {
  const css = background({ ...initial, pattern: "checker", spacing: 15 })
  expect(css).toContain("30px 30px")
  expect(css).toContain("conic-gradient")
  expect(
    background({ ...initial, pattern: "staggered" }).match(/radial-gradient/g)
  ).toHaveLength(2)
})
test("edits only relevant controls, bounds the width and resets the declaration", () => {
  const { container } = render(<Tool messages={m} />)
  const code = () => container.querySelector("code")?.textContent
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (el: Element, value: string) =>
    fireEvent.change(el, { target: { value } })
  const slider = (name: string) => screen.getByRole("slider", { name })
  const start = code()
  expect(start).toBe("background: " + background(initial) + ";")
  for (const pattern of patterns) {
    click(m[pattern])
    expect(code()).toBe(
      "background: " + background({ ...initial, pattern }) + ";"
    )
  }
  expect(screen.queryByRole("slider", { name: m.width })).toBeNull()
  change(slider(m.cell), "32")
  click(m.stripes)
  change(slider(m.angle), "117")
  change(slider(m.width), "15")
  expect(code()).toContain("117deg")
  change(slider(m.spacing), "8")
  expect(slider(m.width)).toHaveProperty("value", "4")
  click(m.reset)
  expect(code()).toBe(start)
})
test("recovers from invalid input, swaps colors and uses the picker", () => {
  const { container } = render(<Tool messages={m} />)
  const paper = screen.getByRole("textbox", { name: m.paper + " HEX" })
  fireEvent.change(paper, { target: { value: "no" } })
  expect(screen.getByRole("alert").textContent).toBe(m.hex)
  const copy = screen.getByRole("button", { name: m.copy })
  expect(copy).toHaveProperty("disabled", true)
  const checkbox = screen.getByRole("checkbox")
  fireEvent.click(checkbox)
  expect(paper).toHaveProperty("disabled", true)
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.click(checkbox)
  fireEvent.change(paper, { target: { value: "abc" } })
  fireEvent.click(screen.getByRole("button", { name: m.swap }))
  expect(paper).toHaveProperty("value", initial.ink)
  fireEvent.change(container.querySelector("input[type=color]")!, {
    target: { value: "#123456" },
  })
  expect(container.querySelector("code")?.textContent).toContain("#123456")
})
