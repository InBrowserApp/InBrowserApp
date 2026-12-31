import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import PlaceValueChart from "./client"
import { chart } from "./core/places"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("aligns decimal strings without dropping zeros or filling unused places", () => {
  const row = chart("００５．０７０", 4, 3, "en")
  expect(row.columns.map((c) => c.digit)).toEqual([
    "",
    "0",
    "0",
    "5",
    "0",
    "7",
    "0",
  ])
  expect(row.columns.map((c) => c.label)).toEqual([
    "1000",
    "100",
    "10",
    "1",
    "0.1",
    "0.01",
    "0.001",
  ])
  expect(chart("０，５０", 2, 2, "fr").columns.map((c) => c.digit)).toEqual([
    "",
    "0",
    "5",
    "0",
  ])
  expect(chart("٣٠٥٫٠٧", 3, 2, "ar").columns.map((c) => c.digit)).toEqual([
    "٣",
    "٠",
    "٥",
    "٠",
    "٧",
  ])
  expect(chart(" ७.๓ ", 2, 1, "hi").columns.map((c) => c.digit)).toEqual([
    "",
    "7",
    "3",
  ])
  expect(chart("12", 2, 0, "en").columns.map((c) => c.key)).toEqual([
    "tens",
    "ones",
  ])
})
test("rejects grouping, incomplete or signed values and avoids truncation", () => {
  for (const n of ["1,000", "1.2.3", "-8", "+3", "1.", ".1", "1e3", "a", "2 5"])
    expect(chart(n, 7, 3, "en").error).toBe("format")
  for (const n of ["1000", "1.234"]) {
    const row = chart(n, 3, 2, "en")
    expect(row.error).toBe("range")
    expect(row.columns.every((c) => !c.digit)).toBe(true)
  }
})
test("prints just the six-row chart and keeps the paper size when clearing the example", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  render(<PlaceValueChart messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const [largest, smallest, paper] = screen.getAllByRole("combobox")
  const input = screen.getByRole("textbox")
  const sheet = document.querySelector(".place-print")!
  expect(sheet.querySelectorAll("td")).toHaveLength(18)
  click(m.example)
  expect(document.activeElement).toBe(input)
  expect(sheet.querySelector("tbody tr")?.textContent).toBe("305.07")
  edit(largest!, "2")
  expect(screen.getByRole("alert").textContent).toBe(m.range)
  expect(sheet.textContent).toBe(m.range)
  expect(screen.getByRole("button", { name: m.print })).toHaveProperty(
    "disabled",
    true
  )
  edit(input, "0.50")
  edit(smallest!, "3")
  edit(paper!, "Letter")
  expect(sheet.getAttribute("data-size")).toBe("Letter")
  expect(sheet.querySelector("tbody tr")?.textContent).toBe("0.50")
  click(m.print)
  expect(print).toHaveBeenCalledOnce()
  click(m.clear)
  expect(input).toHaveProperty("value", "")
  expect(sheet.getAttribute("data-size")).toBe("Letter")
  expect(sheet.querySelectorAll("td")).toHaveLength(36)
})
test("loads localized digits without shrinking a wider chart", () => {
  render(<PlaceValueChart lang="ar" messages={m} />)
  const [whole, fraction] = screen.getAllByRole("combobox")
  fireEvent.change(whole!, { target: { value: "7" } })
  fireEvent.change(fraction!, { target: { value: "3" } })
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  screen.getByDisplayValue("٣٠٥٫٠٧")
  expect(whole).toHaveProperty("value", "7")
  expect(fraction).toHaveProperty("value", "3")
})
