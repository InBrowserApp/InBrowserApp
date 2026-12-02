import { expect, test, vi } from "vitest"
import { diffPageText } from "./text-changes"

test("highlights full amounts and keeps surrounding punctuation and whitespace", () => {
  const before = "Budget\n\nUSD 24,800.00."
  const after = "Budget\n\nUSD 27,200.00."
  expect(diffPageText(before, after)).toEqual([
    expect.objectContaining({ value: "Budget\n\nUSD " }),
    expect.objectContaining({ value: "24,800.00", removed: true }),
    expect.objectContaining({ value: "27,200.00", added: true }),
    expect.objectContaining({ value: "." }),
  ])
})

test("uses word boundaries in text without spaces", () => {
  const changes = diffPageText("批准金额是24,800元。", "批准金额是27,200元。")
  expect(changes.map(({ value }) => value)).toEqual([
    "批准金额是",
    "24,800",
    "27,200",
    "元。",
  ])
})

test("retains formatted numbers when a browser lacks Intl.Segmenter", () => {
  vi.stubGlobal(
    "Intl",
    Object.create(Intl, { Segmenter: { value: undefined } })
  )
  try {
    const changes = diffPageText("", "USD 24,800\n")
    expect(changes).toEqual([
      expect.objectContaining({ value: "USD 24,800\n", added: true }),
    ])
    expect(diffPageText("24,800", "27,200").map(({ value }) => value)).toEqual([
      "24,800",
      "27,200",
    ])
  } finally {
    vi.unstubAllGlobals()
  }
})
