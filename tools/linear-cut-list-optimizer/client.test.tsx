import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { planCuts, example } from "./core/plan"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const cut = (parts: string, stock = "1000", kerf = "3", lang = "en") =>
  planCuts({ parts, stock, kerf }, lang)
test("accounts for end fits, final cuts and repeated cutting patterns", () => {
  expect(planCuts(example, "en").plan).toEqual({
    needed: 3,
    stock: 2400000,
    kerf: 3000,
    pieces: 7,
    loss: 15000,
    remaining: 291000,
    patterns: [
      { cuts: [1500000, 897000], remaining: 0, repeat: 2 },
      { cuts: [700000, 700000, 700000], remaining: 291000, repeat: 1 },
    ],
  })
  expect(cut("600\n397").plan?.loss).toBe(3000)
  expect(cut("600\n398").plan?.needed).toBe(2)
  expect(cut("999").plan?.loss).toBe(1000)
  expect(cut("1000").plan?.loss).toBe(0)
})
test("selects the tightest remaining space and retains exact localized decimals", () => {
  expect(cut("600\n500\n450\n40", "1000", "").plan?.patterns[1]?.cuts).toEqual([
    500000, 450000, 40000,
  ])
  expect(cut("0,1\t3\r\n\n", "0,3", "0", "de").plan?.needed).toBe(1)
  expect(cut("０.１x２", "0.3", "0.1").plan?.remaining).toBe(0)
  expect(cut("๑๐×๒", "๒๐", "", "th").plan?.pieces).toBe(2)
  expect(cut("1*500").plan?.pieces).toBe(500)
})
test("refuses incomplete plans and identifies invalid rows", () => {
  expect(cut("1", "").error).toBe("empty")
  expect(cut(" ").error).toBe("empty")
  for (const s of ["0", "-1", "1000000", "x", "0.10001"])
    expect(cut("1", s).error).toBe("invalidStock")
  for (const k of ["1000", "-1", "x"])
    expect(cut("1", "1000", k).error).toBe("invalidKerf")
  for (const bad of [
    "0",
    "1x",
    "x1",
    "1x0",
    "1x-1",
    "1x2.1",
    "2x3x4",
    "a",
    "3.0001",
  ])
    expect(cut("3\n\n" + bad)).toEqual({ error: "invalidRow", row: 3 })
  expect(cut("2\n1001")).toEqual({ error: "oversize", row: 2 })
  expect(cut("1x500\n2").error).toBe("limit")
})
test.each(["en", "ar"])(
  "copies patterns and clears stale results in %s",
  async (lang) => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    screen.getByText(m.empty)
    fireEvent.click(screen.getByText(m.example))
    screen.getByText("1500 + 897")
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    expect(writeText.mock.calls[0]?.[0]).toContain("700 × 3")
    const change = (label: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } })
    change(m.parts, "2500")
    screen.getByText(m.oversize.replace("{n}", "1"))
    expect(screen.queryByText(m.copy)).toBeNull()
    change(m.kerf, "-1")
    screen.getByText(m.invalidKerf)
    change(m.stock, "0")
    screen.getByText(m.invalidStock)
    fireEvent.click(screen.getByText(m.clear))
    screen.getByText(m.empty)
  }
)
test("preserves a pasted list during hydration", () => {
  const client = <Client lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(client)
  for (const [key, value] of Object.entries(example))
    fireEvent.change(container.querySelector('[name="' + key + '"]')!, {
      target: { value },
    })
  render(client, { container, hydrate: true })
  screen.getByText("1500 + 897")
})
test("keeps dense cuts compact and distinguishes kerf from reusable stock", () => {
  const { container } = render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change(m.stock, "1000")
  change(m.parts, "1 × 500")
  screen.getByText("1 × 500", { selector: "bdi" })
  const offcut = () => container.querySelector("svg[viewBox] rect:last-child")
  expect(offcut()?.getAttribute("width")).toBe("500000")
  change(m.kerf, "3")
  change(m.parts, "997")
  expect(offcut()?.getAttribute("width")).toBe("0")
})
