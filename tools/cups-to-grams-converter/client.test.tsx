import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { convert } from "./core/convert"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test.each([
  ["1½", "en", "187.5"],
  ["1 1/2", "en", "187.5"],
  ["1,5", "fr", "187,5"],
  ["๑.๕", "th", "187.5"],
  ["１．５", "ja", "187.5"],
  ["⅓", "en", "41.67"],
])("converts %s cups in %s", (text, lang, expected) => {
  expect(convert(text, "cups", "flour", "us", lang).value).toBe(expected)
})
test("scales rounded US reference weights by the unrounded cup volume", () => {
  expect(convert("2", "cups", "sugar", "metric", "en").value).toBe("422.68")
  expect(convert("1", "cups", "water", "small", "en").value).toBe("200")
  expect(convert("1", "cups", "water", "us", "en").value).toBe("236.59")
})
test("shows common fractions only when exact", () => {
  expect(convert("150", "grams", "sugar", "us", "en").value).toBe("3/4")
  expect(convert("275", "grams", "sugar", "us", "en").value).toBe("1 3/8")
  expect(convert("1", "grams", "flour", "us", "en").value).toBe("0.008")
  expect(convert("60", "grams", "flour", "us", "en").value).toBe("0.48")
})
test("rejects nonpositive, malformed or oversized quantities", () => {
  for (const s of ["-1", "0", "1/0", "2 3/2", "a", "9".repeat(31)])
    expect(convert(s, "cups", "butter", "us", "en")).toMatchObject({
      value: "",
      invalid: true,
    })
  expect(convert("", "cups", "butter", "us", "en").invalid).toBe(false)
})
test("retains the edited quantity on ingredient and cup size changes and copies both units", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const cups = screen.getByLabelText(m.cups) as HTMLInputElement
  const grams = screen.getByLabelText(m.grams) as HTMLInputElement
  const enter = (key: string, value: string) =>
    fireEvent.change(screen.getByLabelText(key), { target: { value } })
  expect(grams.value).toBe("187.5")
  enter(m.grams, "150")
  enter(m.ingredient, "sugar")
  expect(cups.value).toBe("3/4")
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("3/4 ≈ Grams: 150")
  )
  enter(m.size, "metric")
  expect(grams.value).toBe("150")
  expect(cups.value).toBe("0.7098")
  enter(m.cups, "1/0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(grams.value).toBe("")
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(cups)
  fireEvent.click(screen.getByText(m.example))
  expect(cups.value).toBe("1 1/2")
})

test("rejects ambiguous thousands separators in pasted German weights", () => {
  expect(convert("1.000", "grams", "sugar", "us", "de").invalid).toBe(true)
  expect(convert("1000", "grams", "sugar", "us", "de").value).toBe("5")
  expect(convert("1,5", "cups", "sugar", "us", "de").value).toBe("300")
  expect(convert("1.5", "cups", "sugar", "us", "de").value).toBe("300")
})
test("waits for the denominator before reporting an incomplete fraction", () => {
  render(<Client lang="en" messages={m} />)
  const cups = screen.getByLabelText(m.cups)
  fireEvent.focus(cups)
  fireEvent.change(cups, { target: { value: "1 1/" } })
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.blur(cups)
  fireEvent.focus(screen.getByLabelText(m.grams))
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
})
