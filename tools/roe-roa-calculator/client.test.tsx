import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, blank, example, type Field } from "./core/returns"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function solve(p: Partial<typeof blank> = {}, known = false, lang = "en") {
  return calculate({ ...example, ...p }, known, lang)
}
test("computes both returns and leverage on matching averages", () => {
  const results = {
    roe: "20%",
    roa: "8%",
    equity: "60,000",
    assets: "150,000",
    multiple: "2.5×",
  }
  expect(solve().result).toEqual(results)
  expect(
    solve({ equity: "60000", assets: "150000", assetsStart: "bad" }, true)
      .result
  ).toEqual(results)
  expect(solve({ income: "-12000" }).result).toMatchObject({
    roe: "-20%",
    roa: "-8%",
  })
  expect(solve({ income: "-0" }).result?.roe).toBe("0%")
})
test("keeps either return usable without the other balance", () => {
  expect(calculate(blank, false, "en").result).toBeUndefined()
  expect(solve({ income: "" }).result).toBeUndefined()
  expect(solve({ assetsStart: "" }).result).toMatchObject({
    roe: "20%",
    roa: undefined,
    multiple: undefined,
  })
  expect(solve({ equityEnd: "" }).result).toMatchObject({
    roe: undefined,
    roa: "8%",
  })
  expect(solve({ assetsEnd: "", equityStart: "" }).result).toBeUndefined()
})
test("avoids positive returns from a loss and negative equity", () => {
  const r = solve({ income: "-300", equity: "-1000", assets: "3000" }, true)
  expect(r.notes).toEqual(["noEquity"])
  expect(r.result).toMatchObject({
    roe: undefined,
    roa: "-10%",
    multiple: undefined,
  })
  expect(solve({ assets: "0", equity: "0" }, true).notes).toEqual([
    "noEquity",
    "noAssets",
  ])
  expect(solve({ equityStart: "-50000" }).notes).toEqual(["crossing"])
  expect(solve({ equityEnd: "0" }).notes).toEqual(["crossing"])
})
test("rejects mismatched balances before averaging and ignores inactive inputs", () => {
  expect(solve({ equityStart: "150000" }).errors).toEqual({
    equityStart: "excess",
    assetsStart: "excess",
  })
  expect(solve({ assets: "-1", equity: "10" }, true).errors).toEqual({
    assets: "negative",
  })
  expect(solve({ equity: "9", assets: "7" }, true).result).toBeUndefined()
  expect(solve({ assets: "9", equity: "9" }, true).result?.multiple).toBe("1×")
})
test("recognizes localized decimals and validates digit limits", () => {
  expect(
    solve({ equity: "１．０００，５０", income: "100,05" }, true, "de").result
      ?.roe
  ).toBe("10 %")
  expect(
    solve({
      income: "1e3",
      equityStart: "abc",
      assetsEnd: "1".repeat(16),
      equityEnd: "_".repeat(49),
    }).errors
  ).toEqual({
    income: "invalid",
    equityStart: "invalid",
    assetsEnd: "invalid",
    equityEnd: "invalid",
  })
  expect(solve({ income: "0,010" }).errors.income).toBe("invalid")
})
test("distinguishes tiny gains and losses and retains exact half units", () => {
  expect(solve({ income: "0.01" }).result?.roe).toBe("<0.0001%")
  expect(solve({ income: "-0.01" }).result?.roa).toBe(">-0.0001%")
  expect(
    solve({
      equityStart: "999999999999999",
      equityEnd: "0.01",
      assetsStart: "",
    }).result?.equity
  ).toBe("499,999,999,999,999.505")
})
function edit(k: Field, value: string) {
  fireEvent.change(screen.getByLabelText(m[k]), { target: { value } })
}
test("loads, copies, flags errors and clears the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  screen.getByText(m.empty)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("20%")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain(m.multiple + " · 2.5×")
  edit("assetsStart", "1")
  screen.getByText(m.excess)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  edit("assetsStart", "-2")
  screen.getByText(m.negative)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.income))
})
test("switches modes and displays warnings for a single ratio", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("checkbox"))
  edit("income", "-10")
  edit("equity", "0")
  screen.getByText(m.noEquity)
  edit("assets", "100")
  screen.getByText("-10%")
  fireEvent.click(screen.getByRole("checkbox"))
  edit("income", "bad")
  screen.getByText(m.invalid)
})
test("accepts pasted statement spacing only for locales with space grouping", () => {
  for (const lang of ["fr", "no", "pl", "ru", "sv"]) {
    for (const separator of [" ", "\u00a0", "\u202f"]) {
      expect(
        solve(
          { income: "12" + separator + "000", equity: "60 000" },
          true,
          lang
        ).result?.roe
      ).toBe(new Intl.NumberFormat(lang, { style: "percent" }).format(0.2))
    }
    expect(solve({ income: "12 00" }, false, lang).errors.income).toBe(
      "invalid"
    )
  }
  expect(solve({ income: "12 000" }).errors.income).toBe("invalid")
})

test("preserves average mode on clear and example and isolates RTL values", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("checkbox"))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByLabelText(m.equity)).toHaveProperty("value", "60000")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("\u20662.5×\u2069")
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByLabelText(m.assets)).toHaveProperty("value", "")
})
