import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { analyze, csv, share } from "./core/phrases"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import m from "./messages/en.json"
import Client from "./client"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
test("counts overlapping windows and stable ties within line and punctuation boundaries", () => {
  expect(analyze("A a a. b\t C\nb     c, d e! a b", 2, "en", false)).toEqual({
    total: 6,
    rows: [
      { phrase: "a a", count: 2 },
      { phrase: "b c", count: 2 },
      { phrase: "d e", count: 1 },
      { phrase: "a b", count: 1 },
    ],
  })
  expect(
    analyze("a b c d e f", 5, "en", true)?.rows.map((r) => r.phrase)
  ).toEqual(["a b c d e", "b c d e f"])
  expect(analyze("I İ ı i", 1, "tr", false)?.rows).toEqual([
    { phrase: "ı", count: 2 },
    { phrase: "i", count: 2 },
  ])
  expect(analyze("Café Cafe\u0301", 1, "fr", true)?.rows).toEqual([
    { phrase: "Café", count: 2 },
  ])
  expect(
    analyze("今天 天气。今天天气", 2, "zh-CN", false)?.rows.some(
      (r) => r.phrase === "今天天气"
    )
  ).toBe(true)
  expect(analyze("x".repeat(50001), 2, "en", false)).toBeNull()
})
test("exports filtered percentages using all occurrences and keeps small shares nonzero", async () => {
  expect(share(1, 25000)).toBe(0.004)
  expect(share(1, 32)).toBe(3.13)
  const blob = csv(
    ["Phrase", "Count", "Share"],
    [{ phrase: "red blue", count: 2 }],
    3
  )
  expect(await blob.text()).toContain("red blue,2,66.67")
})
test("filters, downloads, changes windows and recovers from short and oversized text", () => {
  render(<Client messages={m} lang="en" />)
  const source = screen.getByRole("textbox")
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("fast delivery")).toBeTruthy()
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.getByText("Fast delivery")).toBeTruthy()
  change(screen.getByRole("searchbox"), "xyz")
  expect(screen.getByText(m.none)).toBeTruthy()
  change(screen.getByRole("searchbox"), "Fast")
  fireEvent.click(screen.getByText(m.download))
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "phrases.csv")
  change(source, "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(source, "one")
  expect(screen.getByText(m.short)).toBeTruthy()
  change(screen.getByRole("combobox"), "1")
  change(source, Array.from({ length: 52 }, (_, i) => "test" + i).join(" "))
  expect(screen.getByText(m.preview)).toBeTruthy()
  change(source, "x".repeat(50001))
  expect(screen.getByText(m.limit)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
})
test("explains missing browser support without trying to segment text", () => {
  vi.stubGlobal("Intl", { NumberFormat: Intl.NumberFormat })
  try {
    render(<Client messages={m} lang="en" />)
    expect(screen.getByRole("alert").textContent).toBe(m.unsupported)
  } finally {
    vi.unstubAllGlobals()
  }
})
