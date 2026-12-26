import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import { units, convert } from "./core/hardness"
import Tool from "./client"
import messages from "./messages/en.json"
afterEach(cleanup)
test("distinguishes US and imperial grains per gallon", () => {
  expect(convert("150", units[0], "en")).toEqual([
    "150",
    "8.4043",
    "15",
    "8.76267",
    "10.5235",
    "1.4987",
  ])
  expect(convert("1", units[3], "en")?.[0]).toBe("17.1181")
  expect(convert("1", units[4], "en")?.[0]).toBe("14.2538")
  expect(convert("1", units[5], "en")?.[0]).toBe("100.087")
})
test("reads local decimals and native digits without interpreting thousands groups", () => {
  for (const [raw, locale] of [
    ["1,5", "de"],
    ["١٫٥", "ar"],
    ["１．５", "ja"],
    ["๑.๕", "th"],
  ] as const) {
    expect(convert(raw, units[2], locale)?.[0]).toBe(
      (15).toLocaleString(locale)
    )
  }
  for (const invalid of ["1,000", "-1", "1e300", "5".repeat(311), "NaN"])
    expect(convert(invalid, units[0], "en")).toBeNull()
  expect(convert("9".repeat(308), units[5], "en")).toBeNull()
  const large = convert("5".repeat(32), units[5], "en")!
  expect(convert(large[0]!, units[0], "en")?.[0]).toBe(large[0])
  expect(convert("0", units[1], "en")).toEqual(Array(6).fill("0"))
})
test("keeps the source precise, clears stale results and restores the example", async () => {
  render(<Tool lang="en" messages={messages} />)
  const fields = screen.getAllByRole<HTMLInputElement>("textbox")
  const change = (value: string) =>
    fireEvent.change(fields[1]!, { target: { value } })
  change("10.0000001")
  expect(fields[0]!.value).toBe("178.48")
  expect(fields[1]!.value).toBe("10.0000001")
  change("-3")
  expect(screen.getByRole("alert").textContent).toBe(messages.invalid)
  expect(fields[0]!.value).toBe("")
  fireEvent.click(screen.getByText(messages.clear))
  expect(document.activeElement).toBe(fields[0])
  expect(fields.every((field) => !field.value)).toBe(true)
  fireEvent.click(screen.getByText(messages.example))
  expect(fields[0]!.value).toBe("150")
  await Promise.resolve()
  expect(fields[0]!.selectionStart).toBe(0)
  expect(fields[0]!.selectionEnd).toBe(3)
})
