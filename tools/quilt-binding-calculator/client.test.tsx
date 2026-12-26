import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, example, fields, type Input } from "./binding"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
const plan = (values: Partial<Input> = {}, lang = "en") =>
  calculate({ ...example.in, ...values }, "in", lang)
test("subtracts one width per join and rounds each fabric order independently", () => {
  expect(plan().result).toMatchObject({
    perimeter: 280000,
    target: 290000,
    joined: 302500,
    minimum: 20000,
    count: 8,
    eighths: 5,
    tenths: 6,
  })
  expect(calculate(example.cm, "cm", "en").result).toMatchObject({
    minimum: 48000,
    count: 8,
    eighths: 5,
    tenths: 5,
  })
})
test("allows single strips and exact fits, including decimal joins", () => {
  const small = { width: "5", length: "15", extra: "0", strip: "4.5" }
  expect(plan(small).result).toMatchObject({
    count: 1,
    joined: 40000,
    eighths: 1,
  })
  expect(plan({ ...small, strip: "4.501" }).result?.eighths).toBe(2)
  expect(plan({ ...small, extra: "0.001" }).result?.count).toBe(2)
  const exact = {
    width: "５０",
    length: "20",
    strip: "2,3",
    fabric: "36,725",
    extra: "0",
  }
  expect(plan(exact, "de").result).toMatchObject({ count: 4, joined: 140000 })
  expect(plan({ ...exact, extra: "0,001" }, "de").result?.count).toBe(5)
  expect(plan({ strip: "๒.๕" }, "th").result).toEqual(plan().result)
})
test("requires every field and rejects impractical or impossible cuts", () => {
  for (const key of fields) {
    expect(plan({ [key]: "" }).message).toBe("empty")
    for (const value of ["bad", "-1", "9999.001", "1.0001", "1e3"])
      expect(plan({ [key]: value }).errors[key]).toBeTruthy()
  }
  expect(plan({ strip: "0" }).errors.strip).toBe("invalid")
  expect(plan({ strip: "40" }).errors.strip).toBe("narrow")
  expect(plan({ strip: "39.999" }).message).toBe("limit")
})
test("keeps each unit's project across changes and removes stale results", () => {
  render(<Client messages={m} lang="ar" />)
  const select = screen.getByLabelText(m.unit)
  const button = () => fireEvent.click(screen.getByText(m.example))
  button()
  expect(screen.getByText("⅝ yd / 0.6 m")).toBeTruthy()
  const strip = screen.getByLabelText(/Strip width/)
  fireEvent.change(strip, { target: { value: "5" } })
  expect(screen.getByText("1¼ yd / 1.2 m")).toBeTruthy()
  fireEvent.change(select, { target: { value: "cm" } })
  button()
  expect(screen.getByText("48 cm")).toBeTruthy()
  fireEvent.change(select, { target: { value: "in" } })
  fireEvent.change(strip, { target: { value: "40" } })
  expect(screen.getByRole("alert").textContent).toContain(m.narrow)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(strip, { target: { value: "39.99" } })
  expect(screen.getByText(m.limit)).toBeTruthy()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByText(m.empty)).toBeTruthy()
})

test("prompts for a missing cut measurement and restores the copyable plan", () => {
  render(<Client messages={m} lang="en" />)
  fireEvent.click(screen.getByText(m.example))
  const fabric = screen.getByLabelText(/Usable fabric/)
  fireEvent.change(fabric, { target: { value: "" } })
  expect(screen.getByText(m.fabric + " …")).toBeTruthy()
  fireEvent.change(fabric, { target: { value: "40" } })
  expect(screen.getByText(m.copy)).toBeTruthy()
})
test("uses a local decimal separator for defaults, example and reset", () => {
  render(<Client messages={m} lang="de" />)
  expect(screen.getByDisplayValue("2,5")).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("2,5 × 40 in")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(/Strip width/), {
    target: { value: "2.5" },
  })
  expect(screen.getByRole("alert").textContent).toContain("2½ = 2,5")
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.queryByRole("alert")).toBeNull()
})
