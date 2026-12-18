/// <reference lib="es2024.promise" />

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { loadSymbolCatalog } from "./catalog"
import { groups, matches } from "./core/symbols"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test.each([
  ["ar", "سهم"],
  ["he", "חץ"],
  ["hi", "तीर"],
  ["fr", "flèche"],
  ["es", "flecha"],
  ["ms", "anak panah"],
  ["id", "panah"],
  ["ja", "矢印"],
  ["ko", "화살표"],
  ["zh-CN", "箭头"],
  ["zh-TW", "箭頭"],
  ["de", "Pfeil"],
  ["sv", "pil"],
  ["no", "pil"],
  ["pl", "strzałka"],
  ["nl", "pijl"],
  ["pt", "seta"],
  ["it", "freccia"],
  ["ru", "стрелка"],
  ["tr", "ok"],
  ["th", "ลูกศร"],
  ["vi", "mũi tên"],
  ["en", "arrow"],
])("indexes symbols and searches for arrows in %s", async (lang, term) => {
  const msg = (await import(`./messages/${lang}.json`)).default
  const catalog = await loadSymbolCatalog(lang, msg)
  expect(catalog.length).toBe(new Set(Object.values(groups).join("")).size)
  for (const { glyph, code, name, terms } of catalog) {
    expect(String.fromCodePoint(parseInt(code.slice(2), 16))).toBe(glyph)
    expect(name).toBeTruthy()
    expect(terms).not.toContain("undefined")
  }
  expect(matches(catalog, "math", "right arrow").map((i) => i.glyph)).toContain(
    "→"
  )
  expect(matches(catalog, "marks", term).map((e) => e.glyph)).toContain("→")
})
test("searches outside a group and distinguishes similar characters", async () => {
  const catalog = await loadSymbolCatalog("en", m)
  const find = (term: string) =>
    matches(catalog, "marks", term).map((e) => e.glyph)
  expect(find("u+2212")).toEqual(["−"])
  expect(find("0x002D")).toEqual([])
  expect(find(" ✔️ ")).toEqual(["✔"])
  expect(find("2713")).toEqual(["✓"])
  expect(find("1/2")).toEqual(["½"])
  expect(find("subscript 2")).toEqual(["₂"])
  expect(find("superscript 2")).toEqual(["²"])
  expect(find("squared")).toContain("²")
  expect(find("cubed")).toContain("³")
  expect(find("superscript minus")).toEqual(["⁻"])
  expect(find("check mark")).toEqual(["✓", "✔"])
  expect(find("fraction")).not.toContain("²")
  expect(find("\u0301")).toEqual([])
  expect(find("not in this collection")).toEqual([])
})
const show = async (writeText: () => Promise<void>) => {
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client messages={m} catalog={await loadSymbolCatalog("en", m)} />)
}
test("moves the tab stop, copies exactly one symbol, clears and switches groups", async () => {
  const copy = vi.fn(async () => {})
  await show(copy)
  const field = screen.getByRole("searchbox")
  fireEvent.change(field, { target: { value: "U+2713" } })
  fireEvent.submit(screen.getByRole("search"))
  const check = screen.getByRole("button", { name: /U\+2713/ })
  expect(document.activeElement).toBe(check)
  fireEvent.click(check)
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith("✓")
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(document.activeElement).toBe(field)
  fireEvent.click(screen.getByRole("button", { name: m.arrows }))
  const left = screen.getByRole("button", { name: /U\+2190/ })
  fireEvent.keyDown(left, { key: "ArrowRight" })
  expect(document.activeElement?.getAttribute("aria-label")).toContain("2191")
  for (const key of ["Home", "ArrowDown", "ArrowUp", "End", "ArrowLeft", "Tab"])
    fireEvent.keyDown(left, { key })
  fireEvent.change(field, { target: { value: "no matches" } })
  expect(screen.getByText(m.empty)).toBeTruthy()
})
test("offers manual selection on denial and ignores stale clipboard responses", async () => {
  const pending = Promise.withResolvers<void>()
  await show(
    vi
      .fn()
      .mockReturnValueOnce(pending.promise)
      .mockRejectedValueOnce(new Error("blocked"))
  )
  fireEvent.click(screen.getByRole("button", { name: /U\+2713/ }))
  fireEvent.click(screen.getByRole("button", { name: /U\+2714/ }))
  await screen.findByText(m.failed)
  await act(async () => pending.resolve())
  const input = screen.getByDisplayValue("✔") as HTMLInputElement
  fireEvent.focus(input)
  fireEvent.click(input)
  expect(input.selectionEnd).toBe(1)
  expect(input.selectionStart).toBe(0)
})
