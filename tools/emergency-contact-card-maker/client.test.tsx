import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, test, vi } from "vitest"
import Maker from "./client"
import m from "./messages/en.json"

const tool = <Maker messages={m} />
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const printButton = () => screen.getByRole("button", { name: m.print })
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("prints eight blank or partially filled cards and clears personal details", () => {
  expect(renderToString(tool)).not.toContain("ice-print")
  vi.stubGlobal("print", vi.fn())
  const view = render(tool)
  const sheet = document.querySelector(".ice-print")!
  expect(sheet.querySelectorAll(".ice-card")).toHaveLength(8)
  expect(printButton()).toHaveProperty("disabled", false)
  expect(sheet.textContent).not.toContain("Alex Lee")
  edit(m.holder, "  Lin  ")
  edit(m.phone1, "\u202e+49 123 456")
  edit(m.paper, "Letter")
  expect(sheet.getAttribute("data-paper")).toBe("Letter")
  for (const card of sheet.querySelectorAll(".ice-card")) {
    expect(card.querySelector('[data-line="holder"]')?.textContent).toBe("Lin")
    expect(
      card.querySelector('[data-line="phone1"] bdi[dir=ltr]')?.textContent
    ).toBe("+49 123 456")
    expect(card.querySelector('[data-line="phone2"]')?.textContent).toBe("")
  }
  fireEvent.click(printButton())
  expect(window.print).toHaveBeenCalledOnce()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.holder))
  expect(document.body.textContent).not.toContain("+49 123 456")
  fireEvent.click(screen.getByText(m.sample))
  expect(sheet.textContent).toContain(m.samplePlace)
  edit(m.holder, "Real name")
  expect(sheet.textContent).not.toContain("555")
  expect(sheet.textContent).not.toContain(m.samplePlace)
  expect(screen.getByLabelText(m.phone1)).toHaveProperty("value", "")
  view.unmount()
  expect(document.querySelector(".ice-print")).toBeNull()
})

test("blocks lines too wide to print and allows correction", () => {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
    function (this: Element) {
      return new DOMRect(
        0,
        0,
        this.tagName === "BDI" && this.textContent === "long" ? 101 : 100,
        12
      )
    }
  )
  render(tool)
  edit(m.meeting, "long")
  expect(printButton()).toHaveProperty("disabled", true)
  expect(
    screen.getByLabelText(m.meeting).getAttribute("aria-describedby")
  ).toBe(screen.getByRole("alert").id)
  expect(
    document.querySelector(".ice-print")?.getAttribute("data-invalid")
  ).toBe("true")
  const paste = "x".repeat(10000)
  edit(m.meeting, paste)
  expect(document.querySelector(".ice-print")?.textContent).not.toContain(paste)
  expect(screen.getByLabelText(m.meeting)).toHaveProperty("value", paste)
  edit(m.meeting, "Gate")
  expect(printButton()).toHaveProperty("disabled", false)
  expect(screen.queryByRole("alert")).toBeNull()
})

test("preserves the order and spacing of international phone groups in both fields", () => {
  render(tool)
  edit(m.holder, "ليلى ١")
  edit(m.phone1, "+٩٧١ ٥٠ ١٢٣ ٤٥٦٧")
  edit(m.phone2, "۰۱۲ ۳۴۵ ۶۷۸۹ ")
  expect(screen.getByLabelText(m.phone1)).toHaveProperty(
    "value",
    "+971 50 123 4567"
  )
  expect(screen.getByLabelText(m.phone2)).toHaveProperty(
    "value",
    "012 345 6789 "
  )
  for (const card of document.querySelectorAll(".ice-card")) {
    expect(card.textContent).toContain("ليلى ١")
    expect(card.textContent).toContain("+971 50 123 4567")
    expect(card.textContent).toContain("012 345 6789")
  }
})
