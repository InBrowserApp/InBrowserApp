import { expect, it } from "vitest"
import { blankPattern, examplePattern, paintLine } from "./pattern"
import { buildPrintDocument, printPattern } from "./print"
import messages from "./messages/en.json"
import { vi } from "vitest"

it("prints the chart and thread key with text symbols and counts", () => {
  const doc = document.implementation.createHTMLDocument()
  const title = "<em>Cross stitch</em>"
  buildPrintDocument(doc, examplePattern(), { messages, title, lang: "en" })
  expect(doc.title).toBe(title)
  expect(doc.querySelector("em")).toBeNull()
  expect(doc.querySelectorAll("section svg")).toHaveLength(1)
  expect(doc.querySelector("thead")?.textContent).toContain(messages.thread)
  expect(doc.querySelector("table")?.textContent).toContain("DMC 321")
})

it("splits large charts and keeps the row and column ranges readable in RTL", () => {
  const doc = document.implementation.createHTMLDocument()
  const large = paintLine(
    blankPattern(68, 80),
    { x: 67, y: 79 },
    { x: 67, y: 79 },
    1
  )
  buildPrintDocument(doc, large, { messages, title: "Pattern", lang: "he" })
  expect(doc.documentElement.dir).toBe("rtl")
  expect(doc.querySelectorAll("section svg")).toHaveLength(4)
  expect(doc.querySelectorAll("section p")[3]?.textContent).toBe(
    "Column 35–68, row 41–80"
  )
  expect(doc.querySelectorAll("section svg")[3]?.textContent).toContain("A")
  expect(doc.querySelectorAll("table tr")).toHaveLength(2)
})

it("keeps the bold grid lines aligned across printed panels", () => {
  const doc = document.implementation.createHTMLDocument()
  buildPrintDocument(doc, blankPattern(68, 12), {
    messages,
    title: "Pattern",
    lang: "en",
  })
  const majorLines = [...doc.querySelectorAll("section svg")].map((panel) =>
    panel.querySelectorAll("path")[1]?.getAttribute("d")
  )
  expect(majorLines).toEqual([
    "M10 0v12M20 0v12M30 0v12M0 10h34",
    "M6 0v12M16 0v12M26 0v12M0 10h34",
  ])
})

it("opens a print document and reports a blocked pop-up", () => {
  const options = { messages, title: "Pattern", lang: "en" }
  const popup = {
    document: document.implementation.createHTMLDocument(),
    focus: vi.fn(),
    print: vi.fn(),
    opener: {},
  }
  const open = vi
    .spyOn(window, "open")
    .mockReturnValueOnce(null)
    .mockReturnValueOnce(popup as unknown as Window)
  try {
    expect(printPattern(blankPattern(), options)).toBe(false)
    expect(printPattern(blankPattern(), options)).toBe(true)
    expect(popup.opener).toBeNull()
    expect(popup.print).toHaveBeenCalledOnce()
  } finally {
    open.mockRestore()
  }
})
