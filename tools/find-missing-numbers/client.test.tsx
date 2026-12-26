import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { parseList, findMissing } from "./core/missing"
import m from "./messages/en.json"

function check(source: string, start = "", end = "", grouped = false) {
  const list = parseList(source)
  if (list.kind !== "ready") throw Error(list.kind)
  const result = findMissing(list, start, end, grouped)
  if (result.kind !== "result") throw Error(result.kind)
  return result
}

test("keeps uniform widths and includes both outer gaps", () => {
  const result = check("005, 002\n005\t004", "0", "08", true)
  expect(result.count).toBe(6n)
  expect(result.copy()).toBe("000–001\n003\n006–008")
  expect(check("1000 1002", "0999").copy()).toBe("0999\n1001")
  expect(check("1000 1002", "999").copy()).toBe("999\n1001")
  expect(check("01, 1, 3").copy()).toBe("2")
  expect(check("0 1 2 2").count).toBe(0n)
})

test("handles native digits, numeric order and exact values above Number precision", () => {
  expect(check("１０、९، ٧；۸;๑๒").preview).toBe("11")
  expect(check("١؛٣").preview).toBe("2")
  expect(check("9007199254740992,9007199254740994").preview).toBe(
    "9007199254740993"
  )
  const end = "9".repeat(30)
  const result = check("0 " + end)
  expect(result.count).toBe(BigInt(end) - 1n)
  expect(result.copy()).toBe("1–" + (BigInt(end) - 1n))
})

test("caps input by entry count and rejects malformed or overlong IDs", () => {
  expect(parseList(" \t,;").kind).toBe("empty")
  for (const value of ["1.2", "-2", "3e4", "x", "0".repeat(31)])
    expect(parseList("1 " + value)).toEqual({ kind: "invalid", entries: 2 })
  expect(parseList("1 ".repeat(100000)).kind).toBe("ready")
  expect(parseList("1 ".repeat(100001)).kind).toBe("large")
})

test("limits preview lines separately from full copies in both modes", () => {
  const result = check("0 50001")
  expect(result.forced).toBe(false)
  expect(result.preview.split("\n")).toHaveLength(200)
  expect(result.copy().split("\n")).toHaveLength(50000)
  expect(check("0 50002").preview).toBe("1–50001")
  const gaps = check(
    Array.from({ length: 250 }, (_, i) => i * 4).join(" "),
    "",
    "",
    true
  )
  expect(gaps.truncated).toBe(true)
  expect(gaps.copy().split("\n")).toHaveLength(249)
})

afterEach(cleanup)
const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("shows a usable example and updates ranges, feedback and empty states", () => {
  render(<Client lang="en" messages={m} />)
  expect(screen.getByLabelText(m.missing)).toHaveProperty(
    "value",
    "0011\n0013\n0014"
  )
  expect(screen.getByLabelText(m.start)).toHaveProperty("placeholder", "0010")
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.getByLabelText(m.missing)).toHaveProperty(
    "value",
    "0011\n0013–0014"
  )
  fill(m.start, "9")
  fill(m.end, "16")
  expect(screen.getByLabelText(m.missing)).toHaveProperty(
    "value",
    "0009\n0011\n0013–0014\n0016"
  )
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText(m.list))
  fireEvent.click(screen.getByText(m.example))
  fill(m.list, "1 2 3")
  expect(screen.getByText(m.complete)).toBeTruthy()
  fill(m.list, "0 502")
  expect(screen.getByText(m.preview.replace("{n}", "200"))).toBeTruthy()
  fill(m.list, "0 60000")
  expect(screen.getByText(m.grouped.replace("{n}", "50,000"))).toBeTruthy()
  expect(screen.getByText(m.copyRanges)).toBeTruthy()
})

test("invalid edits suppress stale results and recover in place", () => {
  render(<Client lang="en" messages={m} />)
  fill(m.start, "15")
  expect(screen.getByLabelText(m.start).getAttribute("aria-invalid")).toBe(
    "true"
  )
  expect(screen.getByLabelText(m.end).getAttribute("aria-invalid")).toBe(
    "false"
  )
  expect(screen.getByText(m.outside)).toBeTruthy()
  expect(screen.queryByLabelText(m.missing)).toBeNull()
  fill(m.start, "")
  fill(m.end, "1")
  expect(screen.getByText(m.outside)).toBeTruthy()
  fill(m.end, "-1")
  expect(screen.getByText(m.bounds)).toBeTruthy()
  fill(m.start, "a")
  fill(m.end, "")
  expect(screen.getByText(m.bounds)).toBeTruthy()
  fill(m.list, "7 Z")
  expect(screen.getByText(m.invalid.replace("{n}", "2"))).toBeTruthy()
  fill(m.list, "0 ".repeat(100001))
  expect(screen.getByText(m.large.replace("{n}", "100,000"))).toBeTruthy()
  fill(m.list, "5 7")
  fill(m.start, "4")
  expect(screen.getByLabelText(m.missing)).toHaveProperty("value", "4\n6")
})
