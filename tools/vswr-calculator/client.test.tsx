import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { convert, format, type Source } from "./core/match"
import Client from "./client"
import m from "./messages/en.json"

function match(source: Source, input: string, lang = "en") {
  const result = convert(source, input, lang)
  if (typeof result !== "object") throw new Error(String(result))
  return result
}

test("converts voltage and power ratios separately", () => {
  const swr = match("vswr", "2")
  expect(swr.gamma.toNumber()).toBeCloseTo(1 / 3, 14)
  expect(swr.loss.toNumber()).toBeCloseTo(9.54242509439325, 13)
  expect(swr.power.toNumber()).toBeCloseTo(100 / 9, 13)
  expect(swr.mismatch.toNumber()).toBeCloseTo(0.5115252244738, 12)
  expect(match("s11", "−２０").power.toNumber()).toBe(1)
  expect(match("loss", "20").s11.toNumber()).toBe(-20)
  expect(match("gamma", "0,1", "fr").vswr.toNumber()).toBeCloseTo(11 / 9, 14)
  expect(match("power", "25").vswr.toNumber()).toBe(3)
})
test("distinguishes perfect match from total reflection without negative zero", () => {
  const perfect = match("vswr", "1")
  expect(format(perfect.loss, "en", "loss")).toBe("∞")
  expect(format(perfect.s11, "en", "s11")).toBe("−∞")
  expect(format(perfect.mismatch, "en", "mismatch")).toBe("0")
  const full = match("power", "100")
  expect(format(full.vswr, "en", "vswr")).toBe("∞")
  expect(format(full.mismatch, "en", "mismatch")).toBe("∞")
  expect(format(full.loss, "en", "loss")).toBe("0")
})
test("keeps extreme finite values separate from endpoints", () => {
  const tiny = match("gamma", "0.0000000000000000000001")
  expect(tiny.loss.toString()).toBe("440")
  expect(match("loss", tiny.loss.toString()).gamma.eq(tiny.gamma)).toBe(true)
  const small = match("loss", "480")
  expect(format(small.mismatch, "en", "mismatch")).toBe("4.34294E-48")
  expect(format(small.vswr, "en", "vswr")).toBe("> 1")
  const high = match("gamma", "0.99999999999999999999")
  expect(format(high.power, "en", "power")).toBe("< 100")
  expect(high.mismatch.isFinite()).toBe(true)
  expect(match("s11", "-0.00000000000000000001").vswr.isFinite()).toBe(true)
})
test("rejects invalid ranges and ambiguous syntax", () => {
  expect(convert("gamma", " ", "en")).toBeUndefined()
  for (const [source, raw] of [
    ["vswr", "0.9"],
    ["vswr", "1:1"],
    ["vswr", "1e20"],
    ["vswr", "2".repeat(25)],
    ["loss", "-1"],
    ["s11", "20"],
    ["s11", "-481"],
    ["gamma", "-1"],
    ["gamma", "1.1"],
    ["power", "101"],
    ["power", "-0.1"],
  ] as const) {
    expect(typeof convert(source, raw, "en")).toBe("string")
  }
})
test("clears stale readings and restores the initial example", () => {
  render(<Client lang="en" messages={m} />)
  const change = (value: string) =>
    fireEvent.change(screen.getByRole("textbox"), { target: { value } })
  expect(screen.getByText("9.54243 dB")).toBeTruthy()
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "power" } })
  expect(screen.getByText(m.empty)).toBeTruthy()
  change("0")
  expect(screen.getByText(m.perfect)).toBeTruthy()
  change("100")
  expect(screen.getByText(m.total)).toBeTruthy()
  change("101")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText(m.total)).toBeNull()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByText("2:1")).toBeTruthy()
})
