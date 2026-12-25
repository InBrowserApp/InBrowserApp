import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate } from "./core/ctr"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("adds grouped and localized counts exactly, preserving source line numbers", () => {
  expect(calculate("  \n0  1,000\r\n5\t2", "en")).toMatchObject({
    clicks: 5n,
    impressions: 1002n,
    warning: 3,
  })
  expect(calculate("١٢\t٣٠٠", "ar")).toMatchObject({
    clicks: 12n,
    impressions: 300n,
  })
  expect(calculate("1 000\t1 250", "fr")).toMatchObject({
    clicks: 1000n,
    impressions: 1250n,
  })
  expect(
    calculate("999999999999999 999999999999999\n".repeat(1000), "en")
  ).toMatchObject({ clicks: 999999999999999000n })
})
test("distinguishes missing, invalid and zero counts", () => {
  expect(calculate("  ", "en")).toEqual({ kind: "empty" })
  expect(calculate("0 0", "en")).toEqual({ kind: "zero", line: 1 })
  for (const input of [
    "1",
    "1 2 3",
    "2.5 7",
    "1 -2",
    "1e2 300",
    "\t45",
    "1 1000000000000000",
    "12 1,00",
  ])
    expect(calculate("5 100\n" + input, "en")).toEqual({
      kind: "invalid",
      line: 2,
    })
  expect(calculate("1 20\n".repeat(1001), "en")).toEqual({ kind: "limit" })
})
const button = (name: string) => screen.getByRole("button", { name })
test("uses total impressions, copies the breakdown and clears it", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.example))
  expect(screen.getByText("3.63636%")).toBeTruthy()
  expect(screen.getByText("10%")).toBeTruthy()
  fireEvent.click(button(m.copy))
  expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    "Row\tClicks\tImpressions\tCTR\n1\t30\t1,000\t3%\n2\t10\t100\t10%\nTotal\t40\t1,100\t3.63636%"
  )
  fireEvent.click(button(m.clear))
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.getByRole("textbox")).toBe(document.activeElement)
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "1 4" } })
  fireEvent.click(button(m.copy))
  expect(writeText).toHaveBeenLastCalledWith(
    "Row\tClicks\tImpressions\tCTR\n1\t1\t4\t25%"
  )
})
test("allows zero clicks, warns about repeated clicks and invalidates stale totals", () => {
  render(<Calculator lang="en" messages={m} />)
  const input = screen.getByRole("textbox")
  const change = (value: string) =>
    fireEvent.change(input, { target: { value } })
  change("0 10")
  expect(screen.getByText("0%")).toBeTruthy()
  change("12 10")
  expect(screen.getByText(m.warning.replace("{line}", "1"))).toBeTruthy()
  change("1 0")
  expect(screen.getByText(m.zero.replace("{line}", "1"))).toBeTruthy()
  change("2\t3\n4")
  fireEvent.blur(input)
  expect(screen.getByText(m.hint)).toBeTruthy()
  expect(screen.getByText(m.invalid.replace("{line}", "2"))).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", true)
})
