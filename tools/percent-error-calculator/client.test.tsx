import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate, formatter } from "./core/errors"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test.each([
  [
    "en",
    "1",
    "2.234567890123454999999",
    "1.23456789012345",
    "123.456789012345%",
  ],
  ["en", "1", "2.234567890123455", "1.23456789012346", "123.456789012346%"],
  [
    "en",
    "1",
    "2.234567890123455000001",
    "1.23456789012346",
    "123.456789012346%",
  ],
  [
    "en",
    "3",
    "6.703703670370364999999",
    "3.70370367037036",
    "123.456789012345%",
  ],
  ["de", "−0,3", "−0,1", "0,2", "66,6666666666667 %"],
  ["en", "1e-300", "2e-300", "1e-300", "100%"],
  ["en", "1e-300", "1e308", "1e+308", "1e+610%"],
  [
    "en",
    "9007199254740992",
    "9007199254740992.01",
    "0.01",
    "1.11022302462516e-16%",
  ],
])(
  "compares readings against the magnitude of %s %s",
  (lang, ref, value, absolute, percent) => {
    const result = calculate(ref, value, lang)
    if (result.kind !== "valid") throw new Error(result.kind)
    const row = result.rows[0]!
    const format = formatter(lang)
    expect(format(row.absolute)).toBe(absolute)
    expect(format(row.relative, true)).toBe(percent)
  }
)

test("preserves trial order and copies the comparison as spreadsheet cells", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  expect(screen.getByText("2%")).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.reference))
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getAllByText("2%")).toHaveLength(2)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0].split("\n").slice(1)).toEqual([
    "100\t98\t2\t0.02\t2%",
    "100\t100\t0\t0\t0%",
    "100\t102\t2\t0.02\t2%",
  ])
})

test("keeps absolute error at zero reference and removes stale results on errors", () => {
  render(<Calculator lang="en" messages={m} />)
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  edit(m.reference, "0")
  expect(screen.getByText(m.zero)).toBeTruthy()
  expect(screen.getByText("98", { selector: "dd bdi" })).toBeTruthy()
  expect(screen.queryByText("2%")).toBeNull()
  edit(m.reference, "1x")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  edit(m.reference, "3")
  edit(m.measured, "2\n\n1 cm")
  expect(screen.getByText(m.line.replace("{line}", "3"))).toBeTruthy()
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  edit(m.measured, "3\n".repeat(1001))
  expect(screen.getByText(m.limit)).toBeTruthy()
  edit(m.measured, "3")
  expect(screen.getByText("0%")).toBeTruthy()
})

test("bounds a reference before expanding it across a thousand trials", () => {
  const readings = "1\n".repeat(1000)
  expect(calculate("1." + "0".repeat(600000), readings, "en").kind).toBe(
    "invalid"
  )
  expect(calculate("1", readings, "en").kind).toBe("valid")
})

test("rejects ambiguous grouped references and readings instead of changing their magnitude", () => {
  expect(calculate("9.998", "10", "de").kind).toBe("invalid")
  expect(calculate("10", "10\n9.998", "de")).toEqual({ kind: "line", line: 2 })
  expect(calculate("10", "9,998", "en").kind).toBe("line")
  const result = calculate("10", "9,998\n9.998e0", "de")
  if (result.kind !== "valid") throw new Error(result.kind)
  expect(result.rows.map((row) => row.relative?.toString())).toEqual([
    "0.0002",
    "0.0002",
  ])
})
