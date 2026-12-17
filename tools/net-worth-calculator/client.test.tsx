import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
import { calculate, groups } from "./core/worth"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
it("retains cents at the upper limit and subtracts exact balances", () => {
  const all = Object.fromEntries(
    groups.assets.map((k) => [k, "999999999999.99"])
  )
  expect(calculate(all, "en").result?.net).toBe("5,999,999,999,999.94")
  expect(
    calculate({ cash: "0,10", investments: "0,20", auto: "0,30" }, "de").result
      ?.net
  ).toBe("0,00")
  expect(calculate({ otherDebts: "١٠٫٠١" }, "ar").result?.negative).toBe(true)
})
it("does not infer group separators or silently round", () => {
  for (const raw of [
    "-1",
    "1,000",
    "3.456",
    "1e5",
    "1000000000000",
    "5".repeat(33),
  ])
    expect(calculate({ cash: raw }, "en").result).toBeNull()
})
it("copies only totals, clears and hides stale results on error", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const cash = screen.getByLabelText(m.cash)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(button(m.copy).hasAttribute("disabled")).toBe(true)
  fireEvent.click(button(m.example))
  expect(document.activeElement).toBe(cash)
  await waitFor(() => expect((cash as HTMLInputElement).selectionEnd).toBe(4))
  expect((cash as HTMLInputElement).selectionStart).toBe(0)
  screen.getByText("88,000.00")
  fireEvent.click(button(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      "Assets — 270,000.00\nDebts — 182,000.00\nNet worth — 88,000.00"
    )
  )
  fireEvent.click(button(m.clear))
  change(m.cash, "5000")
  change(m.education, "8000")
  screen.getByText("-3,000.00")
  screen.getByText(m.negative)
  change(m.cash, "-20")
  expect(screen.getByRole("alert").id).toBe(
    cash.getAttribute("aria-describedby")
  )
  expect(screen.queryByText("-3,000.00")).toBeNull()
  expect(button(m.copy).hasAttribute("disabled")).toBe(true)
  change(m.cash, "8000")
  screen.getByText("0.00")
})
