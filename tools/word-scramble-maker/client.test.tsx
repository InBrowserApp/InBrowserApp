import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import Maker from "./client"
import { readWords, scramble } from "./core/jumble"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("checks normalized letters and prevents anagram conflicts", () => {
  expect(readWords(" Café \r\n\nstraße", "de").words).toEqual([
    Array.from("CAFÉ"),
    Array.from("STRASSE"),
  ])
  expect(readWords("iz", "tr").words).toEqual([["İ", "Z"]])
  expect(readWords("stop\n\nPOST", "en")).toEqual({
    error: "duplicate",
    line: 3,
  })
  expect(readWords("cafe\u0301\nCAFÉ", "fr").error).toBe("duplicate")
  expect(readWords("A\uFE0FA", "en").error).toBe("invalid")
  expect(readWords("STOP\nPO\u034FST", "en").error).toBe("invalid")
  expect(readWords("oo", "en").error).toBe("same")
  for (const bad of [
    "a",
    "a1",
    "air gap",
    "x".repeat(13),
    "a" + "\u0301".repeat(10) + "b",
  ])
    expect(readWords(bad, "en").error).toBe("invalid")
  expect(readWords("x".repeat(2001), "en").error).toBe("long")
  expect(
    readWords(Array.from("abcdefghijklm", (c) => c + "z").join("\n"), "en")
      .error
  ).toBe("many")
})
test("keeps repeated letters and finds another prompt even with a stuck random source", () => {
  const letters = Array.from("AAB")
  vi.spyOn(Math, "random").mockReturnValue(0.999)
  expect(scramble(letters)).toEqual(Array.from("BAA"))
  expect(scramble(letters, Array.from("BAA"))).toEqual(Array.from("ABA"))
  expect(scramble(["A", "B"], ["B", "A"])).toEqual(["B", "A"])
  expect(letters.join("")).toBe("AAB")
})
test("matches the printed answers to the visible prompts through edits", () => {
  vi.stubGlobal("print", vi.fn())
  const { container } = render(<Maker lang="en" messages={m} />)
  const pages = () => document.querySelectorAll(".jumble-print .jumble-sheet")
  const prompts = () => container.querySelector("ol")!.textContent
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (el: Element, value: string) =>
    fireEvent.change(el, { target: { value } })
  const initial = prompts()
  change(screen.getByLabelText(m.title), "Space")
  change(screen.getByRole("combobox"), "Letter")
  expect(prompts()).toBe(initial)
  click(m.key)
  expect(pages()[1]?.innerHTML).toBe(
    container.querySelector(".jumble-sheet")!.innerHTML
  )
  expect(pages()[0]?.querySelector("ol")!.textContent).toBe(initial)
  click(m.shuffle)
  expect(screen.getByRole("status").textContent).toBe(m.shuffled)
  expect(pages()[1]?.querySelector("ol")!.textContent).toBe(prompts())
  fireEvent.click(screen.getByRole("checkbox"))
  expect(pages()).toHaveLength(1)
  click(m.print)
  expect(window.print).toHaveBeenCalledOnce()
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  const area = screen.getByLabelText(m.words)
  change(area, "بحر")
  expect(container.querySelector(".jumble-prompt")?.getAttribute("dir")).toBe(
    "rtl"
  )
  expect(container.querySelector(".jumble-answer")?.textContent).toBe("بحر")
  change(area, "GO")
  expect(screen.getByRole("button", { name: m.shuffle })).toHaveProperty(
    "disabled",
    true
  )
  change(area, "XXX")
  screen.getByText(m.same.replace("{line}", "1"))
  change(area, "a".repeat(2001))
  screen.getByText(m.long)
  expect(pages()).toHaveLength(0)
})
test("avoids splitting marks on browsers without segmentation", () => {
  vi.stubGlobal("Intl", {})
  expect(readWords("MOON", "en").error).toBe("unsupported")
})
