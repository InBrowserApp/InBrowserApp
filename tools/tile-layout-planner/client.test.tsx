// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import english from "./messages/en.json"

const title = "Tile Layout Planner"
const key = "inbrowser:tile-layout"
const button = (name: string) => screen.getByRole("button", { name })
const field = (name: string) =>
  screen.getByRole<HTMLInputElement>("spinbutton", { name, exact: true })
const fieldChange = (name: string, value: string) =>
  fireEvent.change(field(name), { target: { value } })

function setup() {
  return render(<Client messages={english} lang="en" title={title} />)
}

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.restoreAllMocks()
})

it("keeps physical dimensions when switching units and remembers the last valid layout", () => {
  const { unmount } = setup()
  expect(screen.getByText("420 × 320 cm")).toBeDefined()
  fireEvent.change(screen.getByRole("combobox", { name: english.unit }), {
    target: { value: "millimeter" },
  })
  expect(field(english.width).value).toBe("4200")
  fireEvent.click(button(english.rotate))
  expect(field(english.tileWidth).value).toBe("300")
  expect(field(english.tileHeight).value).toBe("600")
  fireEvent.click(button(english.half))
  expect(button(english.half).getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(button(english.corner))
  expect(button(english.corner).getAttribute("aria-pressed")).toBe("true")
  const saved = localStorage.getItem(key)
  fieldChange(english.width, "")
  expect(screen.getByRole("status").textContent).toBe(english.invalid)
  expect(button(english.print).hasAttribute("disabled")).toBe(true)
  expect(localStorage.getItem(key)).toBe(saved)
  unmount()
  setup()
  expect(field(english.width).value).toBe("4200")
  expect(button(english.half).getAttribute("aria-pressed")).toBe("true")
})

it("prints the current vector diagram and the grouped cuts with measurement context", () => {
  const doc = document.implementation.createHTMLDocument()
  const print = vi.fn()
  const focus = vi.fn()
  const open = vi
    .spyOn(window, "open")
    .mockReturnValueOnce(null)
    .mockReturnValueOnce({ document: doc, print, focus } as unknown as Window)
  setup()
  fireEvent.click(button(english.print))
  expect(screen.getByRole("alert").textContent).toBe(english.printUnavailable)
  fireEvent.click(button(english.print))
  expect(open).toHaveBeenCalledTimes(2)
  expect(doc.title).toBe(title)
  expect(doc.documentElement.lang).toBe("en")
  expect(doc.body.querySelector("header")?.textContent).toContain(
    "Grout joint 0.3 cm"
  )
  expect(doc.body.querySelector("figure path")?.getAttribute("d")).toContain(
    "M"
  )
  expect(doc.body.querySelectorAll("tbody tr").length).toBeGreaterThan(0)
  expect(print).toHaveBeenCalledOnce()
  expect(screen.queryByRole("alert")).toBeNull()
})

it("recovers a malformed saved plan and reports an exact fit", () => {
  localStorage.setItem(key, "{")
  setup()
  expect(screen.getByText("420 × 320 cm")).toBeDefined()
  fireEvent.click(button(english.straight))
  fireEvent.click(button(english.corner))
  fieldChange(english.width, "60")
  fieldChange(english.height, "30")
  const cuts = screen.getByRole("region", { name: english.cutList })
  expect(within(cuts).getByText(english.noCuts)).toBeDefined()
  fieldChange(english.tileWidth, "0.01")
  fieldChange(english.tileHeight, "0.01")
  fieldChange(english.grout, "0")
  expect(screen.getByRole("status").textContent).toBe(english.tooMany)
})

it("keeps measurements available when browser storage is disabled", () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked")
  })
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked")
  })
  setup()
  fieldChange(english.width, "400")
  expect(screen.getByText("400 × 320 cm")).toBeDefined()
})
