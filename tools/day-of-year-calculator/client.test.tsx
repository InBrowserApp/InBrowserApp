import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { fromDate, fromCode } from "./core/ordinal"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

test.each([
  ["0001-01-01", "0001-001", 364],
  ["0099-12-31", "0099-365", 0],
  ["1900-03-01", "1900-060", 305],
  ["2000-02-29", "2000-060", 306],
  ["2024-12-31", "2024-366", 0],
  ["2025-03-01", "2025-060", 305],
  ["9999-12-31", "9999-365", 0],
] as const)("round trips %s", (iso, code, left) => {
  const result = fromDate(iso)
  expect(result).toMatchObject({ code, left })
  expect(fromCode(code, "en")).toEqual(result)
})
test("handles localized digits and compact data codes", () => {
  for (const [text, lang] of [
    ["\u20662024-060\u2069", "ar"],
    ["\u20662024060\u2069", "he"],
    ["２０２４－０６０", "ja"],
    ["٢٠٢٤-٠٦٠", "ar"],
    ["२०२४०६०", "hi"],
    ["๒๐๒๔๐๖๐", "th"],
    [" 2024060 ", "de"],
  ] as const)
    expect(fromCode(text, lang)).toEqual(fromDate("2024-02-29"))
})
test("prevents rollover into a different year", () => {
  for (const value of ["2025-02-29", "0000-01-01", ""])
    expect(fromDate(value)).toBeNull()
  for (const value of [
    "0000-001",
    "2025-000",
    "2024-367",
    "2024-60",
    "๒๐๒๔-零",
    "٢٠٢٤-001",
    "2024-٠٦٠",
    "2024-01-01",
  ])
    expect(fromCode(value, "en")).toBeNull()
  for (const value of ["1900-366", "9999-366"])
    expect(fromCode(value, "en")).toBe("common")
})
test("uses local today, updates both ways, copies canonical form and recovers from errors", () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2025, 0, 1, 0, 5))
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const date = screen.getByLabelText(m.date) as HTMLInputElement
  const code = screen.getByLabelText(m.ordinal) as HTMLInputElement
  expect(date.value).toBe("2025-01-01")
  fireEvent.change(date, { target: { value: "2024-02-29" } })
  expect(code.value).toBe("2024-060")
  fireEvent.focus(code)
  fireEvent.change(code, { target: { value: "2024-06" } })
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByText(m.hint)).toBeTruthy()
  fireEvent.blur(code)
  expect(screen.getByRole("alert").textContent).toBe(m.invalidCode)
  fireEvent.focus(code)
  fireEvent.change(code, { target: { value: "2024366" } })
  expect(date.value).toBe("2024-12-31")
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith("2024-366")
  fireEvent.change(code, { target: { value: "2025366" } })
  expect(screen.getByRole("alert").textContent).toBe(m.common)
  expect(date.value).toBe("")
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(code, { target: { value: "" } })
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.click(screen.getByText(m.today))
  expect(code.value).toBe("2025-001")
})
