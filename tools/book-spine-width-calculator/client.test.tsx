import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { expect, test, vi, afterEach } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { calculate, format, initial } from "./core/spine"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
test("uses KDP inches per page or sheet caliper and pages per inch", () => {
  const v = initial("fr", true)
  for (const [paper, mm] of [
    ["white", "11.44016"],
    ["cream", "12.7"],
    ["premium", "11.92276"],
    ["caliper", "10"],
    ["ppi", "12.7"],
  ] as const) {
    const r = calculate(v, paper, "mm", "fr").result!
    expect(r.spine.toString()).toBe(mm)
    expect(r.left.toString()).toBe("155.575")
    expect(r.right.minus(r.left).eq(r.spine)).toBe(true)
  }
  v.bleed = { text: "٠", unit: "mm" }
  v.caliper.text = "0.00001"
  expect(
    format(calculate(v, "caliper", "mm", "ar").result!.spine, "mm", "en")
  ).toBe("0.000001")
})
test("checks page counts, custom settings and geometry", () => {
  const v = initial("en", true)
  for (const pages of [
    "1",
    "201",
    "10002",
    "0",
    "2.2",
    "1e2",
    "111111111111111111111",
  ]) {
    v.pages.text = pages
    expect(calculate(v, "white", "in", "en").errors.pages).toBe("even")
  }
  for (const [lang, count] of [
    ["en", "10,000"],
    ["de", "10.000"],
    ["fr", "10 000"],
  ] as const) {
    v.pages.text = count
    expect(calculate(v, "white", "in", lang).spine!.div(25.4).toString()).toBe(
      "22.52"
    )
  }
  v.pages.text = "10,00"
  expect(calculate(v, "white", "in", "en").errors.pages).toBe("even")
  v.pages.text = "２００"
  v.ppi.text = "bad"
  expect(calculate(v, "ppi", "in", "en").errors.ppi).toBe("positive")
  v.width.text = "999"
  expect(calculate(v, "cream", "in", "en").range).toBe(true)
  v.width.text = "6"
  v.height.text = "250"
  expect(calculate(v, "cream", "in", "en").range).toBe(true)
  v.height.text = "9"
  v.bleed.text = "-1"
  expect(calculate(v, "white", "in", "en").errors.bleed).toBe("nonnegative")
  v.bleed.text = "0"
  expect(calculate(v, "white", "in", "en").result!.fullHeight.toString()).toBe(
    "228.6"
  )
})
test("downloads a dimensioned guide and preserves values across unit changes", async () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByRole("img", { name: m.cover })).toBeTruthy()
  expect(screen.getByText("0.4504 in")).toBeTruthy()
  expect(screen.getByText("12.7004 × 9.25 in")).toBeTruthy()
  expect(screen.getByText("6.125 · 6.5754 in")).toBeTruthy()
  fireEvent.click(screen.getByText(m.download))
  const [blob] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(await blob.text()).toContain('width="322.59016mm" height="234.95mm"')
  change(m.unit, "mm")
  expect(screen.getByText("11.44016 mm")).toBeTruthy()
  change(m.width + " (mm)", "127")
  change(m.unit, "in")
  expect(screen.getByText("10.7004 × 9.25 in")).toBeTruthy()
  change(m.unit, "mm")
  change(m.paper, "caliper")
  expect(screen.getByText("10 mm")).toBeTruthy()
  change(m.caliper, "120")
  expect(screen.getByText("12 mm")).toBeTruthy()
  change(m.pages, "201")
  expect(screen.getByText(m.even)).toBeTruthy()
  expect(screen.queryByText("12 mm")).toBeNull()
  change(m.pages, "10000")
  change(m.paper, "ppi")
  change(m.ppi, "1")
  expect(screen.getByText(m.range)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.pages, "200")
  change(m.ppi, "500")
  expect(screen.getByText("10.16 mm")).toBeTruthy()
  expect(
    screen.getByRole("button", { name: m.download }).hasAttribute("disabled")
  ).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  await Promise.resolve()
  expect(document.activeElement).toBe(screen.getByLabelText(m.pages))
  expect(screen.getByText("0.4504 in")).toBeTruthy()
})
