import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import { estimate, example } from "./core/caffeine"
import m from "./messages/en.json"

function single(time: string, amount = "100", half = "5", lang = "en") {
  return estimate([{ ...example[0]!, time, amount }], "01:00", half, lang)
}

test("adds separate decay estimates before rounding", () => {
  const { total, rows } = estimate(example, "23:00", "5", "en")
  expect(total).toEqual({ left: 47.5, intake: 140 })
  expect(rows.map((row) => row.left)).toEqual([22.5, 25])
  expect(estimate(example, "23:00", "2.5", "en").total?.left).toBe(18.125)
})
test("uses the preceding 24 hours and counts a drink exactly at bedtime in full", () => {
  expect(single("20:00").rows[0]).toMatchObject({ previous: true, left: 50 })
  expect(single("01:00").rows[0]).toMatchObject({ previous: false, left: 100 })
  expect(single("22:30").total?.left).toBeCloseTo(100 / Math.sqrt(2), 10)
})
test("reads localized quantities and rejects invalid times, amounts or half-lives", () => {
  expect(single("20:00", "90,5", "2,5", "fr").total?.left).toBe(22.625)
  expect(single("20:00", "１００", "５", "ja").total?.left).toBe(50)
  expect(single("20:00", "๑๐๐", "๕", "th").total?.left).toBe(50)
  expect(single("20:00", "١٠٠", "٥", "ar").total?.left).toBe(50)
  for (const amount of ["", "1e2", "-2", "0", "2001", "1,234"])
    expect(single("00:00", amount).total).toBeUndefined()
  for (const half of ["", "25", "0"])
    expect(single("00:00", "50", half).invalidHalf).toBe(true)
  expect(single("20:00", "2.000", "5", "de").invalidAmount).toBe(true)
  expect(single("24:00").invalidTime).toBe(true)
  expect(estimate(example, "", "5", "en").invalidBed).toBe(true)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("edits servings, removes stale results, copies the estimate and resets", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  screen.getByText("47.5 mg")
  screen.getByText("90 mg → 22.5 mg")
  click(m.add)
  expect(screen.queryByRole("alert")).toBeNull()
  expect(document.activeElement).toBe(screen.getAllByRole("combobox")[2])
  change(screen.getAllByLabelText(m.amount)[2]!, "0")
  screen.getByText(m.invalidAmount)
  expect(screen.queryByRole("status")).toBeNull()
  change(screen.getAllByRole("combobox")[2]!, "espresso")
  screen.getByText("87.5 mg")
  change(screen.getByLabelText(m.bed), "01:00")
  expect(screen.getAllByText(new RegExp(m.yesterday))).toHaveLength(3)
  click(m.remove + " 2")
  expect(document.activeElement).toBe(screen.getAllByRole("combobox")[1])
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("170 mg"))
  click(m.reset)
  screen.getByText("47.5 mg")
})
