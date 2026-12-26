import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { blank, example, calculate } from "./core/rent"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const solve = (patch: Partial<typeof blank> = {}, lang = "en") =>
  calculate({ ...blank, gross: "5000", ...patch }, lang)
test("compares all-in cost with the tighter of the two limits", () => {
  expect(solve(example).result).toEqual({
    limit: "1,200.00",
    rows: [
      { key: "grossCap", value: "1,500.00" },
      { key: "netCap", value: "1,400.00" },
      { key: "budget", value: "1,400.00" },
      { key: "extras", value: "200.00" },
      { key: "total", value: "1,450.00" },
      { key: "over", value: "50.00" },
    ],
  })
  expect(solve({ ...example, net: "5000" }).result?.rows.at(-1)).toEqual({
    key: "under",
    value: "50.00",
  })
  expect(solve({ listing: "1500" }).result?.rows.at(-1)).toEqual({
    key: "exact",
    value: "0.00",
  })
})
test("retains shortfalls even when rent is zero", () => {
  expect(solve({ net: "900" }).result?.limit).toBe("900.00")
  const { result } = solve({
    net: "50",
    other: "80",
    extras: "40",
    listing: "0",
  })
  expect(result?.limit).toBe("0.00")
  expect(result?.rows).toContainEqual({ key: "gap", value: "70.00" })
  expect(result?.rows.at(-1)).toEqual({ key: "over", value: "70.00" })
  expect(solve({ gross: "0" }).result?.limit).toBe("0.00")
})
test("rounds down once, after applying the annual share", () => {
  expect(solve({ gross: "1000", period: "annual" }).result?.limit).toBe("25.00")
  expect(solve({ gross: "100", period: "annual" }).result?.limit).toBe("2.50")
  expect(solve({ gross: "1", period: "annual" }).result?.limit).toBe("0.02")
  expect(
    solve({ gross: "999999999999.99", share: "99.99" }).result?.limit
  ).toBe("999,899,999,999.99")
})
test("parses local amounts and avoids silently ignoring expenses", () => {
  expect(solve({ extras: "99,15" }, "de").result?.limit).toBe("1.400,85")
  expect(solve({ gross: "５０００", extras: "๑๐๐" }).result?.limit).toBe(
    "1,400.00"
  )
  expect(solve({ other: "100" }).errors.net).toBe("needNet")
  expect(solve({ gross: "", share: "" }).result).toBeNull()
  for (const share of ["0", "100.01", "1.003", "-1"])
    expect(solve({ share }).errors.share).toBe("rateError")
  for (const listing of [
    "1e4",
    "-10",
    "1000000000001",
    "1,234",
    "abc",
    "3.125",
  ])
    expect(solve({ listing }).errors.listing).toBe("invalid")
})
test("updates the comparison, copies it and clears private inputs", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const copy = screen.getByRole("button", { name: m.copy })
  expect(copy.hasAttribute("disabled")).toBe(true)
  click(m.example)
  screen.getByText("1,200.00")
  const live = screen.getByText(m.over).parentElement!
  expect(live.getAttribute("aria-live")).toBe("polite")
  fill(m.listing, "1100")
  expect(live.textContent).toContain(m.under)
  fill(m.listing, "1250")
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("Over budget — 50.00")
    )
  )
  fill(m.period, "monthly")
  fill(m.gross, "3000")
  screen.getByText("700.00")
  fill(m.net, "")
  screen.getByRole("alert")
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  click(m.clear)
  screen.getByText(m.empty)
  expect(document.activeElement).toBe(screen.getByLabelText(m.gross))
})

test("rejects ambiguous pasted groups and formats negative zero consistently", () => {
  expect(solve({ gross: "60,000", period: "annual" }, "de").errors.gross).toBe(
    "invalid"
  )
  expect(solve({ gross: "5.000" }).errors.gross).toBe("invalid")
  expect(solve({ listing: "١٫٢٥٠" }, "ar").errors.listing).toBe("invalid")
  expect(solve({ listing: "١٢٥٠٫٥٠" }, "ar").result?.rows.at(-1)?.key).toBe(
    "under"
  )
  expect(solve({ share: "30.000" }).errors.share).toBe("rateError")
  const r = solve({
    net: "-0",
    gross: "-0.00",
    extras: "-0",
    listing: "-0",
  }).result
  expect(r?.rows.map((row) => row.value)).toEqual(Array(6).fill("0.00"))
})

test("allows a take-home budget without imposing the default gross share", () => {
  const { result } = solve({ ...example, gross: "", share: "" })
  expect(result?.limit).toBe("1,200.00")
  expect(result?.rows.map((r) => r.key)).toEqual([
    "net",
    "other",
    "netCap",
    "extras",
    "total",
    "over",
  ])
  expect(solve({ gross: "-0" }).result?.rows[0]?.value).toBe("0.00")
  expect(solve({ share: "" }).errors.share).toBe("rateError")
})

test("shows zero spending explicitly when budgeting with take-home pay alone", () => {
  const { result } = solve({ gross: "", net: "3800" })
  expect(result?.rows.slice(0, 2)).toEqual([
    { key: "net", value: "3,800.00" },
    { key: "other", value: "0.00" },
  ])
  render(<Client lang="en" messages={m} />)
  const share = screen.getByLabelText<HTMLInputElement>(m.share)
  fireEvent.change(screen.getByLabelText(m.net), { target: { value: "3800" } })
  expect(share.value).toBe("")
  fireEvent.change(screen.getByLabelText(m.gross), {
    target: { value: "5000" },
  })
  expect(share.value).toBe("30")
})
