import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { calculate, example } from "./core/heat"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const run = (patch: Partial<ReturnType<typeof example>>) =>
  calculate({ ...example("en"), ...patch }, "en")
test("estimates each interface temperature, allowing a blank candidate", () => {
  expect(run({})).toMatchObject({
    maximum: 4,
    status: "below",
    temperatures: { junction: "90", case: "75", sink: "70", margin: "10" },
  })
  expect(run({ sa: " " })).toEqual({ maximum: 4, errors: {} })
  expect(run({ sa: "4" }).status).toBe("equal")
  expect(run({ sa: "4.0001" }).status).toBe("above")
  expect(run({ limit: "60" }).maximum).toBeNull()
  expect(run({ limit: "30" }).maximum).toBeNull()
  expect(run({ ambient: "−10", jc: "0", cs: "0" }).maximum).toBe(11)
})
test("rounds limits down and compares exact products at the boundary", () => {
  expect(
    run({ power: "3", ambient: "0", limit: "2", jc: "0", cs: "0" }).maximum
  ).toBe(0.666666)
  expect(
    run({ ambient: "0", limit: "0.3", jc: "0.1", cs: "0.2", power: "1" })
      .maximum
  ).toBeNull()
  expect(
    run({
      ambient: "0",
      limit: "0.3",
      jc: "0.1",
      cs: "0.1",
      sa: "0.1",
      power: "1",
    }).status
  ).toBe("equal")
  expect(
    run({
      power: "0.9999",
      ambient: "0",
      limit: "0.0001",
      jc: "0.0001",
      cs: "0",
    }).maximum
  ).toBe(1.0001e-8)
})
test("validates the optional rating separately and accepts local inputs", () => {
  expect(run({ sa: "0" })).toEqual({ maximum: 4, errors: { sa: "positive" } })
  expect(
    run({
      power: "0",
      sa: "20000001",
      limit: "1001",
      ambient: "-273.16",
      jc: "-1",
      cs: "1e2",
    }).errors
  ).toEqual({
    power: "positive",
    sa: "positive",
    limit: "temperature",
    ambient: "temperature",
    jc: "resistance",
    cs: "resistance",
  })
  expect(
    run({ ambient: "-273.15", jc: "10001", cs: "0.12345", power: "wrong" })
      .errors
  ).toEqual({ power: "positive", jc: "resistance", cs: "resistance" })
  expect(calculate({ ...example("de"), jc: "１，５" }, "de").maximum).toBe(4)
})
test("updates and copies the estimate, removes stale values and resets", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const candidate = screen.getByLabelText(/Heat sink to ambient/)
  const edit = (value: string) =>
    fireEvent.change(candidate, { target: { value } })
  const click = (name: string) => fireEvent.click(screen.getByText(name))
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain("Junction temperature · 90 °C")
  edit("4")
  expect(screen.getByText(m.equal)).toBeTruthy()
  edit("0")
  expect(screen.getByRole("alert").textContent).toBe(
    m.positive.replace("{max}", "20000000").replace("{digits}", "18")
  )
  expect(screen.queryByText(m.junction)).toBeNull()
  edit("")
  expect(screen.getByText("4 °C/W")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(/Junction temperature limit/), {
    target: { value: "50" },
  })
  expect(screen.getByText(m.impossible)).toBeTruthy()
  click(m.clear)
  expect(document.activeElement).toBe(
    screen.getByLabelText(/Power dissipation/)
  )
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText(m.below)).toBeTruthy()
  fireEvent.change(screen.getByLabelText(/Power dissipation/), {
    target: { value: "0" },
  })
  expect(screen.queryByText(m.empty)).toBeNull()
  expect(screen.getByRole("alert").textContent).toContain("10000")
})
test("isolates signed results in right to left output", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="he" messages={m} />)
  fireEvent.change(screen.getByLabelText(/Heat sink to ambient/), {
    target: { value: "5" },
  })
  fireEvent.click(screen.getByText(m.copy))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0].replaceAll("\u200e", "")).toContain(
    "\u2066-10 °C\u2069"
  )
})

test("can check the displayed maximum without rounding up or losing a tiny margin", () => {
  for (const power of ["9", "0.0001"]) {
    const sa = String(run({ power }).maximum)
    expect(run({ power, sa }).status).toBe(power === "9" ? "below" : "equal")
  }
  expect(
    run({
      ambient: "99.9999",
      limit: "100",
      power: "0.0001",
      jc: "0",
      cs: "0",
      sa: "1.000000000000000001",
    })
  ).toMatchObject({
    status: "above",
    temperatures: { margin: "-0.0000000000000000000001" },
  })
  expect(run({ sa: "0.0000000000000000001" }).errors.sa).toBe("positive")
})
