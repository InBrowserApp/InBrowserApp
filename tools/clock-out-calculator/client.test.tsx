import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, example, blank, duration } from "./shift"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const plan = (input: Partial<typeof example>, lang = "en-GB") =>
  calculate({ ...example, ...input }, lang)

test("adds unpaid time once and subtracts prior hours", () => {
  expect(plan({})).toMatchObject({
    clock: "16:45",
    next: false,
    remaining: 480,
    span: 510,
  })
  expect(
    plan({ start: "09:00", target: "40", worked: "34:30", pause: "15" })
  ).toMatchObject({ clock: "14:45", remaining: 330, span: 345 })
  expect(plan({ target: "7.30", pause: "" }).clock).toBe("15:33")
  expect(plan({ target: "7,5" }, "de").remaining).toBe(450)
  expect(duration(10080)).toBe("168:00")
})
test("uses exact minutes until the final ceiling, including overnight", () => {
  expect(
    plan({ start: "23:59", target: ".02", worked: ".01", pause: "0" })
  ).toMatchObject({ clock: "00:00", next: true, remaining: 1, rounded: true })
  expect(plan({ target: "8.01", worked: "0.01" }).rounded).toBe(false)
  expect(plan({ target: "23:30" })).toMatchObject({
    clock: "08:15",
    next: true,
    span: 1440,
  })
  expect(plan({ target: "23:31" })).toMatchObject({
    notice: "long",
    remaining: 1411,
  })
  expect(plan({ target: "168", worked: "168" }).notice).toBe("met")
  expect(plan({ target: "", start: "09:00" }).notice).toBe("missing")
  expect(calculate(blank, "en").notice).toBe("missing")
})
test("recognizes native digits and rejects invalid input", () => {
  for (const target of ["７：３０", "٧:٣٠", "۷:۳۰", "७:३०", "๗:๓๐"])
    expect(plan({ target }).remaining).toBe(450)
  for (const target of ["0", "-1", "168:01"])
    expect(plan({ target }).errors.target).toBe("invalidTarget")
  for (const value of ["34:60", "1:2", "1e1", "9".repeat(25)]) {
    expect(plan({ target: value, worked: value }).errors).toEqual({
      target: "invalidHours",
      worked: "invalidHours",
    })
  }
  for (const worked of ["-0.1", "169"])
    expect(plan({ worked }).errors.worked).toBe("invalidWorked")
  for (const pause of ["0:20", "1.2", "-1", "1440"])
    expect(plan({ pause }).errors.pause).toBe("invalidBreak")
})
test("copies next-day context and suppresses invalid or infeasible times", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Client lang="en-GB" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (key: string, value: string) =>
    fireEvent.change(screen.getByLabelText(key), { target: { value } })
  edit(m.start, "22:00")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(write).toHaveBeenCalledWith("06:30 · Next day")
  edit(m.target, "40")
  screen.getByText(m.long)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  edit(m.worked, "35.99")
  screen.getByText(m.round)
  edit(m.pause, "-1")
  screen.getByText(m.invalidBreak)
  click(m.clear)
  screen.getByText(m.missing)
  click(m.example)
  screen.getByText("16:45")
})
