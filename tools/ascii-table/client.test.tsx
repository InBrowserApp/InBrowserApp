import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { codes, lookup, type Group } from "./core/ascii"
import Tool from "./client"
import m from "./messages/en.json"
import zh from "./messages/zh-CN.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const find = (q: string, group: Group = "all") =>
  lookup(q, group, m.names, "en").map((r) => r.code)

test("all 128 codes match their padded representations", () => {
  expect(codes).toHaveLength(128)
  for (const [i, r] of codes.entries()) {
    expect(r.code).toBe(i)
    expect(r.hex).toMatch(/^[0-9A-F]{2}$/)
    expect(r.binary).toMatch(/^[01]{8}$/)
    expect(r.octal).toMatch(/^[0-7]{3}$/)
    expect(Number("0x" + r.hex)).toBe(i)
    expect(Number("0b" + r.binary)).toBe(i)
    expect(Number("0o" + r.octal)).toBe(i)
    if (i > 32 && i < 127) expect(r.character.charCodeAt(0)).toBe(i)
  }
  expect(find("", "printable")).toHaveLength(95)
  expect(find("", "controls")).toHaveLength(33)
  expect(find("SP", "printable")).toEqual([32])
  expect(find("DEL", "controls")).toEqual([127])
})
test("distinguishes literal digits, code bases, case and whitespace", () => {
  for (const q of ["A", "65", " 065 ", "0x41", "0o101", "0b01000001"])
    expect(find(q)).toEqual([65])
  expect(find("a")).toEqual([97])
  expect(find("'7'")).toEqual([55])
  expect(find("7")).toEqual([7])
  expect(find(" ")).toEqual([32])
  expect(find("' '")).toEqual([32])
  expect(find("'")).toEqual([39])
  for (const q of ["128", "-1", "0xGG", "0o8", "0b2", "😀", "0x80"])
    expect(find(q)).toEqual([])
})
test("matches exact mnemonics and localized control names", () => {
  expect(find("lf")).toEqual([10])
  expect(find("ack")).toEqual([6])
  expect(find("TAB")).toEqual([9, 11])
  expect(find("carriage")).toEqual([13])
  expect(find("DEL", "printable")).toEqual([])
  expect(lookup("换", "all", zh.names, "zh-CN").map((r) => r.code)).toEqual([
    10, 12,
  ])
})
test("copies the visible matches with headers, resets filters and handles no results", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const query = screen.getByRole("searchbox")
  fireEvent.change(query, { target: { value: "LF" } })
  expect(screen.getByText("Line feed")).toBeTruthy()
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    "Character\tDecimal\tHex\tOctal\tBinary\nLF\t10\t0A\t012\t00001010"
  )
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "printable" },
  })
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(query)
  expect(screen.getAllByRole("row")).toHaveLength(129)
})

test("copies every row with a quoted TSV field for the double quote", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  const lines = writeText.mock.calls[0]![0].split("\n")
  expect(lines).toHaveLength(129)
  expect(lines[35]).toBe('""""\t34\t22\t042\t00100010')
  expect(lines[128]).toBe("DEL\t127\t7F\t177\t01111111")
})
