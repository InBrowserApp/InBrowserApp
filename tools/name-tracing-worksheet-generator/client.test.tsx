import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import Maker from "./client"
import { prepare } from "./core/worksheet"
import m from "./messages/en.json"

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    measureText: (value: string) => ({
      width: value.length * 50,
      actualBoundingBoxAscent: 84,
      actualBoundingBoxDescent: 28,
    }),
  } as CanvasRenderingContext2D)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("preserves order, accents and duplicates and fits longer names", () => {
  const pages = prepare(
    "  Éva \r\n\u200b\nAna María\nÉva\n" + "x".repeat(20)
  ).pages
  expect(pages?.map((p) => p.name)).toEqual([
    "Éva",
    "Ana María",
    "Éva",
    "x".repeat(20),
  ])
  expect(pages?.map((p) => p.size)).toEqual([80, 80, 80, 70])
  expect(prepare("A\n".repeat(50)).pages).toHaveLength(50)
})
test("rejects the full batch for invalid or unreadable rows", () => {
  for (const value of ["A\n".repeat(51), "x".repeat(5001)])
    expect(prepare(value)).toEqual({ error: "limit" })
  for (const value of ['"A\nB"', "A\tB"])
    expect(prepare("C\n\n" + value)).toEqual({ error: "invalid", line: 3 })
  expect(prepare("A\n" + "x".repeat(34))).toEqual({ error: "long", line: 2 })
})
test("navigates sheets, changes tracing rows and prints every page", async () => {
  Object.defineProperty(document, "fonts", {
    value: { load: async () => [] },
    configurable: true,
  })
  vi.stubGlobal("print", vi.fn())
  render(<Maker messages={m} lang="en" />)
  const button = (name: string) => screen.getByRole("button", { name })
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  await screen.findByRole("img", { name: "Maya" })
  fireEvent.click(button(m.next))
  expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Leo")
  change(m.names, "Maya\nLeo  James")
  expect(screen.getByRole("img").textContent).toContain("Leo  James")
  fireEvent.click(button(m.previous))
  expect(document.querySelectorAll("fieldset text")).toHaveLength(5)
  change(m.tracing, "0")
  change(m.paper, "letter")
  change(m.names, "Ana\nMia")
  expect(
    document.querySelectorAll('.trace-print[data-paper="letter"] text')
  ).toHaveLength(2)
  expect(document.querySelectorAll("fieldset .trace-page path")).toHaveLength(
    16
  )
  change(m.tracing, "7")
  expect(document.querySelectorAll(".trace-print text")).toHaveLength(16)
  fireEvent.click(button(m.print))
  expect(window.print).toHaveBeenCalledOnce()
  change(m.names, "Sam\tJo")
  expect(screen.getByRole("alert").textContent).toContain("1")
  expect(document.querySelector(".trace-print")).toBeNull()
  fireEvent.click(button(m.clear))
  expect(button(m.print)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.example))
  expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Maya")
})
