import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { renderToString } from "react-dom/server"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Tool from "./client"
import m from "./messages/en.json"
import { classify, inventory, targets, example } from "./core/analysis"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
function run(source: string, lang = "en", header = false) {
  const data = inventory(source, header, lang)!
  return classify(data.items!, data.total!, targets("80", "95", lang)!)
}
test("ranks usage costs at exact thresholds", () => {
  const { ranked, groups } = run(example)
  expect(ranked.map((r) => r.grade)).toEqual(["A", "A", "B", "C"])
  expect(groups.map((g) => [g.count, g.value.toFixed()])).toEqual([
    [2, "800"],
    [1, "150"],
    [1, "50"],
  ])
  expect(run("a;0.1;3\nb;0.2;6").ranked.map((r) => r.grade)).toEqual(["A", "B"])
})
test("keeps ties in input order, including crossing both targets and zero", () => {
  const { ranked } = run(
    "Name\tValue\nzero\t0\nx\t0,15\ny\t0,15\nz\t0,70",
    "de",
    true
  )
  expect(ranked.map((r) => [r.sku, r.grade])).toEqual([
    ["z", "A"],
    ["x", "A"],
    ["y", "A"],
    ["zero", "C"],
  ])
  expect(run('"a;b";３;２').ranked[0]!.value.toFixed()).toBe("6")
})
test("rejects malformed and ambiguous rows and protected identifier collisions", () => {
  const error = (s: string) => inventory(s, false, "en")?.error
  for (const s of ['"abc;2', "sku", "x;1\ny;2;3", "sep=;\na;2", "x;2;3;4"])
    expect(error(s)).toBe("invalid")
  for (const s of [
    "x;1e2",
    "x;123456789012345678901",
    "x;1234567890123456",
    "x;-3",
    "x;2;",
    ";4",
    '"x\ny";1',
    "x;1,000",
  ])
    expect(error(s)).toBe("row")
  expect(inventory("SKU;Total", true, "en")?.error).toBe("missing")
  expect(error("x;0")).toBe("zero")
  expect(error("y;1\n y ;3")).toBe("duplicate")
  expect(error("=x;1\n'=x;2")).toBe("conflict")
  expect(error("a;1\n".repeat(5001))).toBe("large")
  expect(error("あ".repeat(90000))).toBe("large")
})
test("points to original row numbers across blank lines", () => {
  expect(inventory("a;5\n\na;4", false, "en")).toEqual({
    error: "duplicate",
    row: 3,
  })
  expect(inventory("sku;value\n\na;5\n\nb;bad", true, "en")).toEqual({
    error: "row",
    row: 5,
  })
})
test("requires increasing cumulative targets inside 0 and 100", () => {
  for (const [a, b] of [
    ["", "95"],
    ["50", ""],
    ["0", "75"],
    ["50", "50"],
    ["95", "80"],
    ["80", "100"],
  ] as const)
    expect(targets(a, b, "en")).toBeUndefined()
  expect(targets("８０，５", "95", "de")!.low.toFixed()).toBe("80.5")
})
const view = <Tool messages={m} lang="en" />
function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
test("recomputes classes and removes stale export actions on errors", () => {
  render(view)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getAllByRole("row")).toHaveLength(5)
  change("A (%)", "60")
  expect(screen.getAllByRole("row")[2]!.children[1]!.textContent).toBe("B")
  change("A + B (%)", "50")
  screen.getByText(m.invalidTargets)
  expect(screen.queryByText(m.download)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getAllByRole("row")[2]!.children[1]!.textContent).toBe("A")
  fireEvent.click(screen.getByText(m.clear))
  change(m.input, "zero;0")
  screen.getByText(m.zero)
  change(m.input, "sku;value\n=1;3")
  screen.getByText(m.row.replace("{n}", "1"))
  fireEvent.click(screen.getByLabelText(m.header))
  screen.getByText(m.warning)
  fireEvent.click(screen.getByText(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.any(Blob),
    "abc-inventory.csv"
  )
})
test("copies decimal values for the local spreadsheet", async () => {
  const writeText = vi.fn()
  const original = Object.getOwnPropertyDescriptor(navigator, "clipboard")
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  })
  try {
    render(<Tool messages={m} lang="de" />)
    change(m.input, "x;1,25")
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining('x\tA\t"1,25"\t100%')
    )
  } finally {
    if (original) Object.defineProperty(navigator, "clipboard", original)
    else Reflect.deleteProperty(navigator, "clipboard")
  }
})
test("previews only the first fifty rows and shows nonzero extreme shares", () => {
  render(view)
  change(
    m.input,
    [
      "one;1;1",
      ...Array.from(
        { length: 50 },
        (_, i) => i + ";0.000000000001;0.000000000001"
      ),
    ].join("\n")
  )
  screen.getByText(m.preview)
  expect(screen.getAllByRole("row")).toHaveLength(51)
  expect(screen.getAllByText("<0.01%").length).toBeGreaterThan(0)
  expect(screen.getAllByText(">99.99%").length).toBeGreaterThan(0)
})
test("keeps a spreadsheet pasted before hydration", () => {
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(view)
  change(m.input, "A;31")
  render(view, { container, hydrate: true })
  screen.getByText(m.download)
})
