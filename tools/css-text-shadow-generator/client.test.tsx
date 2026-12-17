import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Generator from "./client"
import m from "./messages/en.json"
import { presets, shadowValue } from "./core/shadow"

afterEach(cleanup)
const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const output = () => screen.getByText(/^text-shadow:/).textContent
test("uses the first CSS layer as the foreground shadow", () => {
  expect(shadowValue(presets.soft.layers)).toBe("0px 3px 6px rgb(0 0 0 / 30%)")
  render(<Generator messages={m} />)
  expect(screen.queryByRole("button", { name: m.remove })).toBeNull()
  click(m.stacked)
  click(m.add)
  expect(button(m.add)).toHaveProperty("disabled", true)
  expect(button(m.down)).toHaveProperty("disabled", true)
  click(m.up)
  expect(output()?.split(",")[2]).toContain("0px 3px 6px")
  click(m.down)
  click(m.remove)
  expect(output()).toBe(
    "text-shadow: " + shadowValue(presets.stacked.layers) + ";"
  )
  click(m.glow)
  expect(screen.getByRole("combobox")).toHaveProperty("value", "0")
  expect(button(m.up)).toHaveProperty("disabled", true)
})
test("edits a single layer and keeps preview text and colors out of the declaration", () => {
  render(<Generator messages={m} />)
  click(m.add)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "0" } })
  edit(m.color, "#ff00ab")
  edit(m.x, "-4")
  edit(m.y, "0")
  edit(m.blur, "0")
  edit(m.opacity, "65")
  edit(m.foreground, "#000000")
  edit(m.background, "#ffffff")
  edit(m.text, "<img>")
  expect(screen.getByRole("img").textContent).toBe("<img>")
  expect(output()).toBe(
    "text-shadow: -4px 0px 0px rgb(255 0 171 / 65%),\n  0px 3px 6px rgb(0 0 0 / 30%);"
  )
  edit(m.text, "")
  expect(screen.getByRole("img").textContent).toBe(m.sample)
  edit(m.text, "A very long sample heading")
  expect(screen.getByRole("img").style.fontSize).toBe("1.75rem")
})
