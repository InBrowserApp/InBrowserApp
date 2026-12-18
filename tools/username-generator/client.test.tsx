import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import UsernameGenerator from "./client"
import { draw, initial, preview, suggestions } from "./core/handle"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("fits distinct suggestions at each boundary, including two-digit suffixes", () => {
  for (const limit of [12, 15, 20, 30]) {
    for (const separator of ["", "_", ".", "-"]) {
      for (const digits of [false, true]) {
        const max = limit - 3 - separator.length - (digits ? 2 : 0)
        const words = draw()
        for (const keyword of ["", "𐐀".repeat(max), "Fox", "e\u0301"]) {
          const result = suggestions(
            { keyword, limit, separator, digits },
            words
          )
          if (!Array.isArray(result)) throw new Error("Rejected valid settings")
          expect(new Set(result).size).toBe(12)
          for (const name of result) {
            expect(Array.from(name).length).toBeLessThanOrEqual(limit)
            expect(name.startsWith(keyword)).toBe(true)
            expect(name.includes(separator)).toBe(true)
            expect(/\d\d$/.test(name)).toBe(digits)
            expect(name.startsWith("Fox" + separator + "fox")).toBe(false)
          }
        }
        expect(
          suggestions(
            { keyword: "x".repeat(max + 1), limit, separator, digits },
            words
          )
        ).toBe(max)
      }
    }
  }
})
test("rejects formatting controls, punctuation and unsupported starts", () => {
  for (const keyword of [
    "@name",
    "two words",
    "a\u200b",
    "a\ufe0f",
    "2Go",
    "\u0300a",
  ]) {
    expect(suggestions({ ...initial, keyword }, preview)).toBe("invalid")
  }
  expect(suggestions({ ...initial, keyword: "x".repeat(1000) }, preview)).toBe(
    12
  )
  expect(suggestions(initial, { ...preview, first: [] })).toEqual([])
})
test("preserves settings on refresh and copies one idea or all lines", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } })
  render(<UsernameGenerator messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  change(m.keyword, "Luna")
  change(m.limit, "12")
  change(m.separator, "_")
  fireEvent.click(screen.getByLabelText(m.digits))
  expect(screen.getByRole("status").textContent).toBe("")
  click(m.refresh)
  expect(screen.getByRole("status").textContent).toBe(m.updated)
  const names = screen
    .getAllByRole("listitem")
    .map((li) => li.querySelector("bdi")!.textContent!)
  expect(names).toHaveLength(12)
  expect(names.every((name) => /^Luna_[a-z]{3,5}\d{2}$/.test(name))).toBe(true)
  click(m.copyOne.replace("{name}", names[0]!))
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(names[0]))
  click(m.all)
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(names.join("\n")))
  writeText.mockRejectedValueOnce(new Error("Denied"))
  const another = m.copyOne.replace("{name}", names[1]!)
  click(another)
  const failed = await screen.findByRole("button", {
    name: m.failed + ": " + another,
  })
  expect(failed.querySelector("svg.text-destructive")).toBeTruthy()
  change(m.keyword, "keyword")
  expect(screen.getByRole("alert").textContent).toBe(
    m.long.replace("{max}", "6")
  )
  expect(screen.queryByRole("list")).toBeNull()
  change(m.keyword, "?")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
})
