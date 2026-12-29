import { afterEach, expect, test, vi } from "vitest"
import { render, screen, cleanup, fireEvent } from "@testing-library/react"
import { calculate, example, type Inputs } from "./core/dcf"
import DcfCalculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (patch: Partial<Inputs> = {}, years = 5, lang = "en") =>
  calculate({ ...example, ...patch }, years, lang)

test("reconciles both stages with a level perpetuity and an exact zero residual", () => {
  expect(run().result).toMatchObject({
    enterprise: "1,000.00",
    equity: "800.00",
    perShare: "20.00",
    forecast: "379.08",
    continuing: "620.92",
    weight: "62.09%",
  })
  expect(
    run({ cash: "999999999999998", rate: "3", debt: "0" }).result?.enterprise
  ).toBe("33,333,333,333,333,266.67")
  for (let years = 1; years <= 10; years++) {
    expect(run({ debt: "1000" }, years).result).toMatchObject({
      equity: "0.00",
      negative: false,
      perShare: "0.00",
    })
  }
  expect(run({ terminal: "2" }).result?.perShare).toBe("24.27")
})
test("grows the first year, discounts from year end and adds net cash", () => {
  expect(
    run({ growth: "10", debt: "−30", shares: "" }, 2).result
  ).toMatchObject({
    enterprise: "1,200.00",
    equity: "1,230.00",
    perShare: "",
    rows: [
      ["110.00", "100.00"],
      ["121.00", "100.00"],
    ],
  })
  expect(
    run({ growth: "-50", terminal: "-10", debt: "" }, 1).result?.equity
  ).toBe("250.00")
  expect(run({ cash: "０,００１", debt: "0" }, 1, "de").result?.perShare).toBe(
    "2,5E-4"
  )
})
test("requires valid assumptions and distinguishes an unusable growth spread", () => {
  expect(
    run({
      rate: "0",
      terminal: "-100",
      growth: "−101",
      debt: "1e3",
      shares: "0",
      cash: "1234567890123456",
    }).errors
  ).toEqual({
    rate: "positive",
    terminal: "minimum",
    growth: "minimum",
    debt: "invalid",
    shares: "positive",
    cash: "invalid",
  })
  expect(run({ terminal: "10" }).errors.terminal).toBe("spread")
  expect(run({ rate: "10.000000000001", terminal: "10" }).result).toBeDefined()
  expect(run({ cash: " " }).result).toBeUndefined()
  expect(run({ shares: "-2" }).result).toBeUndefined()
})
test("copies the assumptions, shortfall and selected schedule, then removes stale outputs", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<DcfCalculator lang="en" messages={m} />)
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  expect(screen.queryByRole("table")).toBeNull()
  edit(m.years, "10")
  fireEvent.click(screen.getByText(m.clear))
  expect((screen.getByLabelText(m.years) as HTMLSelectElement).value).toBe("5")
  fireEvent.click(screen.getByText(m.example))
  const status = screen.getByRole("status")
  expect(status.textContent).toBe("Value per share 20.00")
  edit(m.shares, "")
  expect(status.textContent).toBe("Equity value 800.00")
  edit(m.shares, "40")
  edit(m.years, "2")
  edit(m.debt, "1050")
  expect(status.textContent).toBe(m.negative)
  expect(status.classList.contains("sr-only")).toBe(false)
  expect(screen.getByText("-1.25")).toBeTruthy()
  fireEvent.click(screen.getByText(m.copy))
  const copied = writeText.mock.calls[0]?.[0]
  expect(copied).toContain(m.debt + "\t1050")
  expect(copied).toContain(m.years + "\t2")
  expect(copied).toContain(m.negative)
  expect(copied).toContain("2\t100.00\t82.64")
  edit(m.terminal, "11")
  expect(screen.getByRole("status").textContent).toContain(m.spread)
  expect(screen.getByLabelText(m.terminal).getAttribute("aria-invalid")).toBe(
    "true"
  )
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  const clear = screen.getByRole("button", { name: m.clear })
  expect(screen.getByText(m.example).closest("button")?.disabled).toBe(true)
  fireEvent.click(clear)
  expect(screen.getByRole("button", { name: m.clear })).toBe(clear)
  expect(clear.hasAttribute("disabled")).toBe(true)
  expect(document.activeElement).toBe(screen.getByLabelText(m.cash))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getAllByRole("row")).toHaveLength(6)
})
test("rounds the terminal share only after applying percentage scaling", () => {
  expect(
    run({ rate: "100", terminal: "0.00999999999999" }, 1).result?.weight
  ).toBe("50%")
  expect(run({ rate: "100", terminal: "0.01" }, 1).result?.weight).toBe(
    "50.01%"
  )
})

test("keeps both stages visible when the terminal share rounds to an endpoint", () => {
  const weight = (terminal: string) =>
    run({ rate: "100", terminal }, 1).result?.weight
  expect(weight("-99.9901")).toBe("<0.01%")
  expect(weight("-99.99")).toBe("0.01%")
  expect(weight("99.9899")).toBe("99.99%")
  expect(weight("99.99")).toBe(">99.99%")
  expect(run({ growth: "-75" }, 10, "de").result?.weight).toBe("<0,01 %")
})
