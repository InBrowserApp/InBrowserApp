import { expect, it, vi } from "vitest"
import { blankPattern, encodeBlock } from "./pattern"
import { buildPrintDocument, printPattern } from "./print"
import messages from "./messages/en.json"

it("prints the piece letters and a matching color key", () => {
  const doc = document.implementation.createHTMLDocument()
  const pattern = {
    ...blankPattern(2, 1),
    cells: [1, encodeBlock({ shape: "hst", first: 0, second: 1, rotation: 3 })],
  }
  buildPrintDocument(doc, pattern, messages, "Quilt layout", "ar")
  expect(doc.documentElement.dir).toBe("rtl")
  expect(doc.querySelectorAll("svg polygon")).toHaveLength(3)
  expect(
    Array.from(doc.querySelectorAll("svg text"), (node) => node.textContent)
  ).toEqual(["A", "A", "B"])
  expect(doc.querySelector("table")?.textContent).toContain(
    "Fabric A11Fabric B01"
  )
})

it("handles a blocked window and keeps unassigned blocks in a printable plan", () => {
  const doc = document.implementation.createHTMLDocument()
  const popup = { document: doc, opener: {}, focus: vi.fn(), print: vi.fn() }
  const open = vi
    .spyOn(window, "open")
    .mockReturnValueOnce(null)
    .mockReturnValueOnce(popup as unknown as Window)
  try {
    expect(printPattern(blankPattern(), messages, "Quilt layout", "en")).toBe(
      false
    )
    expect(printPattern(blankPattern(), messages, "Quilt layout", "en")).toBe(
      true
    )
    expect(doc.body.textContent).toContain("36 × 48 in")
    expect(doc.body.textContent).toContain(messages.empty)
    expect(popup.print).toHaveBeenCalledOnce()
  } finally {
    open.mockRestore()
  }
})
