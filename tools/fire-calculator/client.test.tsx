import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import FireCalculator from "./client"
import { calculate, type Inputs } from "./core/fire"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function plan(edits: Partial<Inputs> = {}, lang = "en") {
  return calculate(
    {
      spending: "3000",
      saved: "180000",
      deposit: "3000",
      rate: "0",
      withdrawal: "4",
      ...edits,
    },
    lang
  )
}

test("uses monthly spending and an annual withdrawal rate", () => {
  expect(plan().result).toEqual({
    months: 240,
    target: "900,000",
    gap: "720,000",
    progress: "20%",
  })
  expect(plan({ withdrawal: "3" }).result?.target).toBe("1,200,000")
  expect(plan({ saved: "900000" }).result).toMatchObject({
    months: "reached",
    gap: "0",
    progress: "100%",
  })
  expect(plan({ saved: "899999.99" }).result).toMatchObject({
    months: 1,
    gap: "0.01",
    progress: "99.99%",
  })
  expect(plan({ saved: "0.01", withdrawal: "7" }).result).toMatchObject({
    progress: "<0.01%",
    target: "514,285.72",
  })
})

test("compounds before deposits and keeps exact annual boundaries", () => {
  expect(plan({ rate: "5" }).result?.months).toBe(143)
  expect(plan({ rate: "−1" }).result?.months).toBe(284)
  const exact = { deposit: "0", rate: "20", saved: "750000" }
  expect(plan(exact).result?.months).toBe(12)
  expect(plan({ ...exact, saved: "749999.99" }).result?.months).toBe(13)
})

test("distinguishes stagnant savings and a loss ceiling from a long wait", () => {
  for (const edits of [
    { rate: "-10" },
    { rate: "5", saved: "0", deposit: "0" },
    { deposit: "0" },
  ])
    expect(plan(edits).result?.months).toBe("never")
  expect(plan({ deposit: "600" }).result?.months).toBe(1200)
  expect(plan({ deposit: "599.99" }).result?.months).toBe("long")
})

test("reads local digits and separators without accepting invalid rates or amounts", () => {
  expect(
    plan({ spending: "3.000,00", rate: "5,00" }, "de").result?.months
  ).toBe(143)
  expect(plan({ deposit: "๓๐๐๐" }, "th").result?.months).toBe(240)
  expect(plan({ saved: "１８００００" }, "ja").result?.months).toBe(240)
  expect(
    plan({
      spending: "0",
      saved: "-1",
      deposit: "1e4",
      rate: "-10.01",
      withdrawal: "0",
    }).errors
  ).toEqual({
    spending: "spendingError",
    saved: "amountError",
    deposit: "amountError",
    rate: "rateError",
    withdrawal: "withdrawalError",
  })
  expect(
    plan({ rate: "1".repeat(40), deposit: "0.009", withdrawal: "100.01" })
      .result
  ).toBeUndefined()
})

test("edits a plan, copies assumptions and recovers from invalid input", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<FireCalculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const enter = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("20 years")).toBeTruthy()
  enter(m.rate, "5")
  expect(screen.getByText(/11 years.*11 months/)).toBeTruthy()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Annual real return (%) — 5")
  )
  enter(m.rate, "21")
  expect(screen.getByRole("alert").textContent).toBe(m.rateError)
  expect(screen.queryByText("900,000")).toBeNull()
  enter(m.rate, "-10")
  expect(screen.getByText(m.never)).toBeTruthy()
  enter(m.saved, "899999")
  expect(screen.getByText(m.never)).toBeTruthy()
  enter(m.rate, "0")
  expect(screen.getByText("1 month")).toBeTruthy()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.spending))
  expect(screen.getByText(m.empty)).toBeTruthy()
})

test("accepts pasted local percentages only for rates", () => {
  expect(plan({ rate: "5,00 %" }, "de").result?.months).toBe(143)
  expect(plan({ withdrawal: "٤٪؜" }, "ar").result?.months).toBe(240)
  expect(plan({ rate: "-%1", withdrawal: "%4,00" }, "tr").result?.months).toBe(
    284
  )
  expect(plan({ rate: "５％", withdrawal: "４％" }, "ja").result?.months).toBe(
    143
  )
  expect(plan({ rate: "5%%", deposit: "15%" }).errors).toEqual({
    rate: "rateError",
    deposit: "amountError",
  })
})

test.each(["ar", "he"])(
  "keeps signs with numbers when pasted into %s text",
  async (lang) => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<FireCalculator lang={lang} messages={m} />)
    fireEvent.click(screen.getByRole("button", { name: m.example }))
    fireEvent.change(screen.getByLabelText(m.rate), { target: { value: "-5" } })
    fireEvent.change(screen.getByLabelText(m.saved), {
      target: { value: "0.01" },
    })
    fireEvent.click(screen.getByRole("button", { name: m.copy }))
    await screen.findByText(m.copied)
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u2066-5\u2069")
    )
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("\u2066<"))
  }
)
