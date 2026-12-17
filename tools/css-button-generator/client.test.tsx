import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Generator from "./client"
import m from "./messages/en.json"
import { contrast, markup, presets, stylesheet } from "./core/btn"

afterEach(cleanup)
const button = (name: string) => screen.getByRole("button", { name })
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })

test("compares unrounded ratios with the normal-text threshold", () => {
  expect(contrast("#ffffff", "#000000")).toEqual({ value: "21.00", pass: true })
  expect(contrast("#FFFFFF", "#198578")).toEqual({ value: "4.49", pass: false })
  expect(contrast("#ffffff", "#2563eb").pass).toBe(true)
  expect(contrast("#ffffff", "#93c5fd").pass).toBe(false)
})
test("keeps user text literal and CSS restricted to hex colors", () => {
  expect(markup("  <a>&  ")).toBe(
    '<button type="button" class="custom-button" dir="auto">&lt;a&gt;&amp;</button>'
  )
  expect(stylesheet({ ...presets.solid, edge: "#fafafa; }" })).toBe("")
  render(<Generator messages={m} />)
  edit(m.text, " ")
  screen.getByText(m.empty)
  expect(button(m.copyHtml)).toHaveProperty("disabled", true)
  edit(m.text, "<a>")
  button("<a>")
  edit(m.fill + " HEX", "#123")
  screen.getByText(m.invalid)
  expect(button(m.copyCss)).toHaveProperty("disabled", true)
  edit(m.fill, "#ffffff")
  expect(button(m.copyCss)).toHaveProperty("disabled", false)
  expect(screen.getByLabelText(m.fill + " HEX")).toHaveProperty(
    "value",
    "#ffffff"
  )
  screen.getByText(new RegExp(m.fail))
})
test("presets and sliders update both states without changing the label", () => {
  render(<Generator messages={m} />)
  edit(m.text, "Save")
  fireEvent.click(button(m.outline))
  edit(m.x, "34")
  edit(m.over + " HEX", "#EEEEEE")
  fireEvent.click(screen.getByRole("checkbox"))
  expect(button("Save").style.backgroundColor).toBe("#EEEEEE")
  const css = screen.getByText(/^\.custom-button/).textContent
  expect(css).toContain("padding: 12px 34px;")
  expect(css).toContain("border: 2px solid #047857;")
  expect(css).toContain(":focus-visible")
  expect(css).toContain(":hover")
})
