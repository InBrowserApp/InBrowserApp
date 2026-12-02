import { expect, it, vi } from "vitest"
import { blankPattern, editCells, examplePattern } from "./pattern"
import { buildPrintDocument, printPattern } from "./print"
import messages from "./messages/en.json"

it("includes stitch meanings for both sides and keeps global row numbers on printed panels", () => {
  const doc = document.implementation.createHTMLDocument()
  const pattern = editCells(
    blankPattern("knitting", 34, 41),
    { x: 33, y: 40 },
    { x: 33, y: 40 },
    3,
    false
  )
  buildPrintDocument(doc, pattern, messages, "Needle chart", "he")
  expect(doc.documentElement.dir).toBe("rtl")
  expect(doc.querySelectorAll("section > svg")).toHaveLength(4)
  expect(doc.querySelector("section h1")?.textContent).toBe(
    "Needle chart · Knitting"
  )
  expect(doc.querySelectorAll("section p")[3]?.textContent).toBe(
    "Columns 34 · Rows 41"
  )
  expect(doc.querySelector("table")?.textContent).toContain(
    "Knit 2 togetherPurl 2 together"
  )
})

it("prints only the right side for circular knitting and uses mesh labels for filet", () => {
  for (const pattern of [
    { ...examplePattern("knitting"), inRound: true },
    examplePattern("filet"),
  ]) {
    const doc = document.implementation.createHTMLDocument()
    buildPrintDocument(doc, pattern, messages, "Chart", "en")
    expect(doc.querySelectorAll("thead th")).toHaveLength(2)
    expect(doc.querySelector("table")?.textContent).not.toContain(
      messages.wrongSide
    )
    expect(doc.querySelector("table")?.textContent).toContain(
      pattern.mode === "filet" ? messages.filledMesh : messages.yarnOver
    )
    const border = doc.querySelector("table svg rect")!
    const inset = Number(border.getAttribute("stroke-width")) / 2
    expect(Number(border.getAttribute("x"))).toBeGreaterThanOrEqual(inset)
    expect(Number(border.getAttribute("y"))).toBeGreaterThanOrEqual(inset)
    expect(Number(border.getAttribute("width"))).toBeLessThanOrEqual(
      1 - 2 * inset
    )
    expect(Number(border.getAttribute("height"))).toBeLessThanOrEqual(
      1 - 2 * inset
    )
  }
})

it("reports blocked pop-ups and prints a chart in an available window", () => {
  const tab = {
    document: document.implementation.createHTMLDocument(),
    opener: {},
    focus: vi.fn(),
    print: vi.fn(),
  }
  const open = vi
    .spyOn(window, "open")
    .mockReturnValueOnce(null)
    .mockReturnValueOnce(tab as unknown as Window)
  const pattern = blankPattern("filet")
  try {
    expect(printPattern(pattern, messages, "Chart", "en")).toBe(false)
    expect(printPattern(pattern, messages, "Chart", "en")).toBe(true)
    expect(tab.print).toHaveBeenCalledOnce()
  } finally {
    open.mockRestore()
  }
})
