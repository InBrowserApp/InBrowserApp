import { expect, it, vi } from "vitest"
import { blankPattern, editCells } from "./pattern"
import { buildPrintDocument, printPattern } from "./print"
import messages from "./messages/en.json"

it("prints each board at the same physical scale and explains how to verify it", () => {
  const pattern = editCells(
    blankPattern(2, 1),
    { x: 29, y: 0 },
    { x: 29, y: 0 },
    5,
    false
  )
  const doc = document.implementation.createHTMLDocument()
  buildPrintDocument(doc, pattern, messages, "Fuse beads", "ar")
  const charts = doc.querySelectorAll("svg")
  expect(doc.documentElement.dir).toBe("rtl")
  expect(charts).toHaveLength(2)
  expect(charts[0]?.querySelectorAll("circle")).toHaveLength(0)
  expect(charts[1]?.querySelectorAll("circle")).toHaveLength(2)
  expect(charts[1]?.getAttribute("width")).toBe("145mm")
  expect(charts[1]?.getAttribute("height")).toBe("145mm")
  expect(charts[1]?.getAttribute("viewBox")).toBe("0 0 29 29")
  expect(charts[1]?.querySelector("circle")?.getAttribute("cx")).toBe("0.5")
  const templates = Array.from(doc.querySelectorAll(".template"))
  expect(templates.map((template) => template.querySelector("svg"))).toEqual(
    Array.from(charts)
  )
  expect(
    templates.map((template) => template.querySelector(".guide")?.textContent)
  ).toEqual(["50 mm", "50 mm"])
  expect(doc.querySelector("table")?.textContent).toContain("Hama 04")
})

it("prints a blank board and handles a blocked print window", () => {
  const doc = document.implementation.createHTMLDocument()
  const popup = { document: doc, focus: vi.fn(), print: vi.fn(), opener: {} }
  const open = vi
    .spyOn(window, "open")
    .mockReturnValueOnce(null)
    .mockReturnValueOnce(popup as unknown as Window)
  try {
    expect(printPattern(blankPattern(), messages, "Beads", "en")).toBe(false)
    expect(printPattern(blankPattern(), messages, "Beads", "en")).toBe(true)
    expect(doc.body.textContent).toContain(messages.empty)
    expect(popup.print).toHaveBeenCalledOnce()
  } finally {
    open.mockRestore()
  }
})
