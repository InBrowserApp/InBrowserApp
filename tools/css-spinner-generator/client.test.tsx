import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Tool from "./client"
import { markup, stylesheet, styles, defaults } from "./core/spinner"
import m from "./messages/en.json"
afterEach(cleanup)
const button = (name: string) => screen.getByRole("button", { name })
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("keeps status text literal and hides the decorative loader", () => {
  for (const style of styles) {
    const html = markup(style, " <b>One & two</b> ")
    expect(html).toContain('role="status"')
    expect(html).toContain('aria-hidden="true"')
    expect(html).toContain("&lt;b&gt;One &amp; two&lt;/b&gt;")
    expect(html.match(/<span><\/span>/g)?.length ?? 0).toBe(
      style === "ring" ? 0 : 3
    )
    const css = stylesheet({ ...defaults, style })
    expect(css.indexOf("animation:")).toBeGreaterThan(
      css.indexOf("@media (prefers-reduced-motion: no-preference)")
    )
    expect(css).toContain("@keyframes loading-" + style)
  }
  expect(stylesheet({ ...defaults, color: "#112233; }" })).toBe("")
})
test("edits size and timing and separates preview settings from copied styles", () => {
  const { container } = render(<Tool messages={m} />)
  const css = () => container.querySelectorAll("code")[1]!.textContent
  expect(css()).toContain("rotate(1turn)")
  fireEvent.click(button(m.dots))
  expect(css()).toContain("scale(0.55)")
  fireEvent.click(button(m.bars))
  edit(m.size, "60")
  edit(m.duration, "1200")
  edit(m.hex, "#00ccff")
  expect(css()).toContain("width: 60px;")
  expect(css()).toContain("scaleY(0.35)")
  expect(css()).toContain("animation-delay: -800ms;")
  expect(css()).toContain("animation-delay: -400ms;")
  expect(css()).toContain("#00ccff")
  const original = css()
  fireEvent.click(button(m.pause))
  fireEvent.click(screen.getByRole("checkbox"))
  expect(css()).toBe(original)
  fireEvent.click(button(m.play))
  fireEvent.click(button(m.reset))
  expect(css()).toBe(stylesheet(defaults))
})
test("blocks unsafe colors and empty labels and allows recovery", () => {
  render(<Tool messages={m} />)
  edit(m.hex, "#FFF")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(button(m.copyCss)).toHaveProperty("disabled", true)
  edit(m.label, " ")
  expect(screen.getAllByRole("alert")).toHaveLength(2)
  for (const [name, message] of [
    [m.label, m.empty],
    [m.hex, m.invalid],
  ] as const) {
    const id = screen.getByLabelText(name).getAttribute("aria-describedby")
    expect(document.getElementById(id!)?.textContent).toBe(message)
  }
  edit(m.color, "#c0ffee")
  expect(button(m.copyCss)).toHaveProperty("disabled", false)
  expect(screen.getByRole("alert").textContent).toBe(m.empty)
  expect(button(m.copyHtml)).toHaveProperty("disabled", true)
  edit(m.label, "Saving…")
  expect(screen.getByText("Saving…")).toBeTruthy()
})
