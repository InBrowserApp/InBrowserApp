import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { lookup } from "./core/sizes"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("reads nominal diameters, unit suffixes and localized digits", () => {
  for (const [input, lang, mm] of [
    ["#7", "en", 5.1054],
    ["#80", "en", 0.3429],
    ["#1", "en", 5.7912],
    ["z", "en", 10.4902],
    ["E", "en", 6.35],
    ["1/4", "en", 6.35],
    ["13 / 64 in", "en", 5.159375],
    ['.25"', "en", 6.35],
    ["0,25 in", "de", 6.35],
    ["２５．４ mm", "ja", 25.4],
    ["#٧", "ar", 5.1054],
    ["१/४", "hi", 6.35],
    ["1″", "en", 25.4],
  ] as const)
    expect(lookup(input, lang)?.mm).toBeCloseTo(mm, 10)
})
test("rejects malformed, ambiguous and out-of-range inputs", () => {
  for (const text of [
    "",
    "#0",
    "#81",
    "#7.5",
    "1/0",
    "1/",
    "1/2/3",
    "1/2 mm",
    "3/2",
    "A1",
    "0",
    "-1",
    "1.1 in",
    "25.400001",
    "1e1",
    "0.0000001",
    "2,000",
    "1 1/4",
    "1mm in",
  ])
    expect(lookup(text, "en")).toBeUndefined()
})
test("compares signed differences and chooses the smaller bit at a midpoint", () => {
  const [metric, fraction, number] = lookup("#7", "en")!.rows
  expect(metric!.nearby[1]!.delta).toBeCloseTo(-0.0054, 10)
  expect(fraction!.nearby[1]!.delta).toBeCloseTo(0.053975, 10)
  expect(number!.nearby.map((bit) => bit.name)).toEqual(["#8", "#7", "#6"])
  expect(number!.nearby[1]!.delta).toBe(0)
  expect(
    lookup("5.15", "en")!.rows[0]!.nearby.find((bit) => bit.closest)?.mm
  ).toBe(5.1)
  expect(lookup("1 in", "en")!.rows[1]!.nearby.at(-1)).toMatchObject({
    name: "1",
    delta: 0,
    closest: true,
  })
})
test("removes stale comparisons and restores the lookup from an example", () => {
  render(<Tool lang="en" messages={m} />)
  const input = screen.getByLabelText(m.input)
  const status = () => screen.getByRole("status").textContent
  expect(status()).toContain("5.1054 mm")
  fireEvent.change(input, { target: { value: "0.000001" } })
  expect(status()).toContain("3.94E-8 in")
  fireEvent.change(input, { target: { value: "#81" } })
  expect(screen.getByRole("alert").textContent).toBe(m.error)
  expect(screen.queryByText(m.matches)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(status()).toBe(m.empty)
  fireEvent.click(screen.getByText("0.25 in"))
  expect(status()).toContain("6.35 mm")
  expect(screen.getAllByText(m.exact)).toHaveLength(2)
})

test.each(["en", "he"])(
  "copies dimensions and signed differences in %s",
  async (lang) => {
    const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
    try {
      render(<Tool lang={lang} messages={m} />)
      fireEvent.click(screen.getByRole("button", { name: m.copy }))
      await screen.findByText(m.copied)
      const copied = copy.mock.calls[0]![0]
      expect(copied).toContain(
        lang === "he"
          ? "\u20665.1054 mm · 0.201 in\u2069"
          : "5.1054 mm · 0.201 in"
      )
      expect(copied).toContain("5.1 mm (−0.0054)")
    } finally {
      copy.mockRestore()
    }
  }
)

test("displays equal offsets at half steps and preserves signs below display precision", () => {
  render(<Tool lang="en" messages={m} />)
  const change = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.input), { target: { value } })
  change("5/128")
  expect(screen.getByText("−0.198438")).toBeTruthy()
  expect(screen.getByText("+0.198438")).toBeTruthy()
  change("0.492126 in")
  expect(screen.getByText("−4E-7")).toBeTruthy()
  change("0.003937 in")
  expect(screen.getByText("+2E-7")).toBeTruthy()
})
