import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { estimate, examples, type Field } from "./core/paint"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function calc(
  values: Partial<Record<Field, string>>,
  room = true,
  lang = "en"
) {
  return estimate({ ...examples.metric, ...values }, room, lang)
}
test("rounds cans independently of displayed volume", () => {
  expect(calc({})).toMatchObject({
    net: "32",
    total: "64",
    paint: "6.4",
    cans: "2",
  })
  expect(calc({ net: "25" }, false)).toMatchObject({ paint: "5", cans: "1" })
  expect(calc({ net: "25.0000001" }, false)).toMatchObject({
    paint: "5",
    cans: "2",
  })
  expect(calc({ net: "0.3", size: "0.01" }, false)).toMatchObject({
    paint: "0.06",
    cans: "6",
  })
  expect(calc({ openings: "", height: "2,5" }, true, "de")).toMatchObject({
    net: "35",
    paint: "7",
  })
  expect(calc({ net: "0.001" }, false).paint).toBe("0.0002")
})
test("reports input errors and retains independent results", () => {
  expect(calc({ openings: "35" }).errors.openings).toBe("deduction")
  expect(calc({ openings: "-1" }).errors.openings).toBe("deduction")
  expect(
    calc({ length: "", coats: "0", size: "0", coverage: "1e3" }).errors
  ).toEqual({ coats: "integer", size: "positive", coverage: "invalid" })
  expect(calc({ length: "not valid", width: "1234567890123" }).errors).toEqual({
    length: "invalid",
    width: "invalid",
  })
  expect(calc({ coats: "1.5" })).toMatchObject({
    net: "32",
    total: undefined,
    errors: { coats: "integer" },
  })
  expect(calc({ size: "" })).toMatchObject({ paint: "6.4", cans: undefined })
})
test("retains separate metric and US edits, switches to known area and copies results", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label, { exact: false }), {
      target: { value },
    })
  edit(m.length, "5")
  expect(screen.getByText("7.4 L")).toBeTruthy()
  fireEvent.click(button(m.us))
  fireEvent.click(button(m.area))
  expect(screen.getByText("4 US gal")).toBeTruthy()
  edit(m.net, "350")
  fireEvent.click(button(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    "Paint needed: 2 US gal\nWhole cans: 2 × 1 US gal\nArea to paint: 350 ft²\nArea for all coats: 700 ft²"
  )
  fireEvent.click(button(m.metric))
  fireEvent.click(button(m.room))
  expect(screen.getByText("7.4 L")).toBeTruthy()
  edit(m.openings, "40")
  expect(screen.getByRole("alert").textContent).toBe(m.deduction)
  expect(button(m.copy)).toHaveProperty("disabled", true)
})

test("starts with a valid sample in a comma-decimal locale", () => {
  render(<Calculator lang="de" messages={m} />)
  expect(screen.getByLabelText(m.height, { exact: false })).toHaveProperty(
    "value",
    "2,5"
  )
  expect(screen.getByText("6,4 L")).toBeTruthy()
})

test("updates the purchase size even if the number of cans stays the same", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  expect(screen.getByText("2 × 5 L")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.size, { exact: false }), {
    target: { value: "4" },
  })
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Whole cans: 2 × 4 L")
  )
})
