import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate } from "./score"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
test("groups threshold values, treats zero as a rating and skips blanks", () => {
  const sample = calculate("0\r\n6\t7  8\n\n9 10", "en").result
  expect(sample).toEqual({
    total: 6,
    score: 0,
    counts: { promoters: 2, passives: 2, detractors: 2 },
  })
  expect(calculate("٩ ١٠ ٧ ٠", "ar").result?.score).toBe(25)
  expect(calculate("० ६ ८", "hi").result?.score).toBe(-67)
  expect(calculate("7 8", "en").result?.score).toBe(0)
  expect(calculate("0", "en").result?.score).toBe(-100)
  expect(calculate("10", "en").result?.score).toBe(100)
  expect(calculate(" \n", "en").result).toBeUndefined()
})
test("includes passives, rounds halves symmetrically and avoids negative zero", () => {
  const score = (promoters: string, passives: string, detractors: string) =>
    calculate({ promoters, passives, detractors }, "en").result?.score
  expect(score("1", "7", "")).toBe(13)
  expect(score("", "7", "1")).toBe(-13)
  expect(score("", "200", "1")).toBe(0)
  expect(score("1.000", "0", "200")).toBeUndefined()
  expect(
    calculate({ promoters: "1.000", passives: "0", detractors: "200" }, "de")
      .result?.score
  ).toBe(67)
  expect(score("999999999", "999999999", "999999999")).toBe(0)
})
test("rejects invalid entries without scoring a partial paste", () => {
  for (const invalid of ["11", "-1", "4.5", "0,010", "N/A", "2e0"]) {
    const run = calculate("10 " + invalid + " 7", "en")
    expect(run.badRating).toBe(invalid)
    expect(run.result).toBeUndefined()
  }
  expect(
    calculate(
      { promoters: "-5", passives: "1000000000", detractors: "0.1" },
      "en"
    ).errors
  ).toHaveLength(3)
})
test("copies the summary, isolates modes and clears stale scores", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (field: HTMLElement, value: string) =>
    fireEvent.change(field, { target: { value } })
  click(m.example)
  screen.getByText("+45")
  click(m.copy)
  await screen.findByRole("button", { name: m.copied })
  expect(write).toHaveBeenCalledWith(
    "Net Promoter Score: +45\nTotal responses: 100\nPromoters: 60 (60%)\nPassives: 25 (25%)\nDetractors: 15 (15%)"
  )
  click(m.ratings)
  click(m.example)
  screen.getByText("+40")
  edit(screen.getByLabelText(m.ratingsLabel), "7 0 x")
  screen.getByText("x")
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  click(m.clear)
  click(m.counts)
  screen.getByText("+45")
  click(m.clear)
  const first = screen.getByLabelText(/Promoters/)
  edit(first, "0")
  screen.getByText(m.noResponses)
  edit(first, "-5")
  screen.getByText(m.invalidCount.replace("{max}", "999,999,999"))
})
test("accepts localized count limits from the validation hint", () => {
  for (const lang of ["fr", "hi", "no", "pl", "ru", "sv"]) {
    const promoters = (999_999_999).toLocaleString(lang)
    expect(
      calculate({ promoters, passives: "", detractors: "" }, lang).result?.total
    ).toBe(999_999_999)
  }
})
