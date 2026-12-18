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

test("keeps the example out of printable output and clears contact details", () => {
  expect(renderToString(tool)).not.toContain("biz-print")
  render(tool)
  const sheet = document.querySelector(".biz-print")!
  expect(sheet.getAttribute("data-valid")).toBe("false")
  edit(m.email, "person@example.org")
  edit(m.name, "   ")
  expect(printButton()).toHaveProperty("disabled", true)
  expect(document.body.textContent).not.toContain(m.sampleName)
  edit(m.name, "  Lee & Co  ")
  expect(sheet.querySelectorAll(".biz-card")).toHaveLength(10)
  for (const card of sheet.querySelectorAll(".biz-card")) {
    expect(card.textContent).toBe("Lee & Coperson@example.org")
    expect(card.querySelectorAll("bdi")).toHaveLength(2)
  }
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(document.body.textContent).not.toContain("person@example.org")
  expect(screen.getByText(m.sample)).toBeTruthy()
  expect(sheet.getAttribute("data-valid")).toBe("false")
})

test("updates the sheet and prints using the selected style and paper", () => {
  vi.stubGlobal("print", vi.fn())
  render(tool)
  edit(m.name, "Alex")
  edit(m.layout, "center")
  edit(m.accent, "#08675e")
  edit(m.paper, "letter")
  const sheet = document.querySelector(".biz-print")!
  expect(sheet.getAttribute("data-paper")).toBe("letter")
  expect(sheet.querySelectorAll('[data-layout="center"]')).toHaveLength(10)
  expect(sheet.querySelector("svg")?.getAttribute("viewBox")).toBe(
    "0 0 177.8 254"
  )
  fireEvent.click(printButton())
  expect(window.print).toHaveBeenCalledOnce()
})

test("identifies the specific overflowing field and restores print after correction", () => {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
    function (this: Element) {
      return new DOMRect(
        0,
        0,
        this.tagName === "BDI" && this.textContent === "too wide"
          ? 100.25
          : 100,
        12
      )
    }
  )
  render(tool)
  edit(m.name, "Alex")
  edit(m.web, "too wide")
  expect(printButton()).toHaveProperty("disabled", true)
  expect(screen.getByLabelText(m.web).getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id
  )
  edit(m.web, "example.org")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(printButton()).toHaveProperty("disabled", false)
})

test("rejects invisible names and keeps oversized pastes out of repeated cards", () => {
  render(tool)
  const clear = screen.getByRole("button", { name: m.clear })
  edit(m.name, " \u200B\u200E")
  expect(printButton()).toHaveProperty("disabled", true)
  expect(clear).toHaveProperty("disabled", false)
  edit(m.name, "A\u200DB")
  expect(printButton()).toHaveProperty("disabled", false)
  const paste = "a".repeat(10000)
  edit(m.email, paste)
  expect(screen.getByLabelText(m.email)).toHaveProperty("value", paste)
  expect(document.body.textContent).not.toContain(paste)
  expect(screen.getByRole("alert").textContent).toBe(m.long)
  expect(printButton()).toHaveProperty("disabled", true)
  edit(m.email, "")
  edit(m.name, "")
  expect(clear).toHaveProperty("disabled", true)
})
