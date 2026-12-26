import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, example } from "./water"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(input: Partial<typeof example> = {}, lang = "en") {
  return calculate({ ...example, ...input }, lang)
}

test("two half changes leave a quarter of the original water", () => {
  const r = run().result!
  expect(r.each.toNumber()).toBe(50)
  expect(r.total.toNumber()).toBe(100)
  expect(r.remaining.toNumber()).toBe(25)
  expect(r.replaced.toNumber()).toBe(75)
  expect(r.first?.toNumber()).toBe(22)
  expect(r.final?.toNumber()).toBe(13)
})
test("higher source nitrate raises the reading and full exchange reaches it", () => {
  const r = run({ tank: "0", source: "16" }).result!
  expect(r.first?.toNumber()).toBe(8)
  expect(r.final?.toNumber()).toBe(12)
  const full = run({ percent: "100", count: "1", source: "0" }).result!
  expect(full.remaining.isZero()).toBe(true)
  expect(full.first?.isZero()).toBe(true)
  expect(full.final).toBeUndefined()
})
test("parses localized decimal volumes, percentages and readings", () => {
  expect(
    run({ volume: "12,5", percent: "20,5" }, "fr").result?.each.toString()
  ).toBe("2.5625")
  expect(run({ tank: "٤٠", source: "٤" }, "ar").result?.final?.toString()).toBe(
    "13"
  )
  expect(
    run({ count: "２", volume: "１００" }, "ja").result?.total.toString()
  ).toBe("100")
})
test("invalid or missing nitrate data never blocks volume calculations", () => {
  for (const source of ["", "-1", "1e5", "???"]) {
    const { result, errors } = run({ source })
    expect(result?.total.toNumber()).toBe(100)
    expect(result?.first).toBeUndefined()
    expect(result?.final).toBeUndefined()
    expect(!!errors.source).toBe(!!source)
  }
})
test("reports invalid inputs and rejects fractional change counts", () => {
  const r = run({
    volume: "0",
    percent: "100.1",
    count: "2.5",
    tank: "-1",
    source: "1".repeat(13),
  })
  expect(r.errors).toEqual({
    volume: "positive",
    percent: "range",
    count: "whole",
    tank: "nonnegative",
    source: "tooLong",
  })
  expect(r.result).toBeUndefined()
  for (const count of ["0", "1001"])
    expect(run({ count }).errors.count).toBe("whole")
  expect(run({ percent: "0" }).errors.percent).toBe("range")
})
test("copies the selected unit, clears estimates and distinguishes tiny residuals from zero", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(screen.getByText("20 L")).toBeDefined()
  expect(screen.queryByText(m.total)).toBeNull()
  click(m.example)
  change(m.unit, "us")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Total replacement water: 100 US gal")
  )
  expect(screen.getByText("13 mg/L")).toBeDefined()
  change(m.source, "")
  expect(screen.queryByText("13 mg/L")).toBeNull()
  change(m.count, "1000")
  expect(screen.getByText("< 0.001%")).toBeDefined()
  expect(screen.getByText("> 99.999%")).toBeDefined()
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  expect(screen.queryByText(m.copy)).toBeNull()
})

test("complementary percentages round to a combined 100% at a half step", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.count), { target: { value: "3" } })
  expect(screen.getByText("57.812%")).toBeDefined()
  expect(screen.getByText("42.188%")).toBeDefined()
})

test.each([
  ["tr", "%25"],
  ["de", "25\u00a0%"],
])(
  "localizes percentages on screen and in the %s clipboard summary",
  async (lang, share) => {
    const writeText = vi.fn()
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Calculator lang={lang} messages={m} />)
    expect(
      screen.getByText(
        (_, element) =>
          element?.tagName === "BDI" && element.textContent === share
      )
    ).toBeDefined()
    fireEvent.click(screen.getByRole("button", { name: m.copy }))
    await screen.findByText(m.copied)
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining(m.replaced + ": " + share)
    )
  }
)
