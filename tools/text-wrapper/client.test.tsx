import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import TextWrapper from "./client"
import { lineWidth, wrapText } from "./core/wrap"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
test("wraps greedily, preserving blank lines and normalizing horizontal spaces", () => {
  expect(
    wrapText(" one\t  two three \r\n \rA\u2028B\u2029C\n", 9, true, false)
  ).toEqual({ text: "one two\nthree\n\nA\nB\n\nC\n", lines: 8, longest: 7 })
  expect(wrapText("a\n\u3000\nb\n\u00a0\nc\u00a0d", 9, true, true).text).toBe(
    "a\n\nb\n\nc\u00a0d"
  )
  expect(wrapText("one\ntwo\nthree\n \t\nfour\nfive", 9, true, true).text).toBe(
    "one two\nthree\n\nfour five"
  )
})
test("keeps a long identifier intact on request, splitting only oversized tokens otherwise", () => {
  expect(wrapText("a xyz123 b", 4, false, false)).toEqual({
    text: "a\nxyz123\nb",
    lines: 3,
    longest: 6,
  })
  expect(wrapText("a xyz123 b", 4, true, false).text).toBe("a\nxyz1\n23 b")
  expect(wrapText("abc def", 3, true, false).text).toBe("abc\ndef")
})
test("counts visible characters without breaking emoji, flags or combining accents", () => {
  const s = "e\u0301👩‍👩‍👦‍👦🇳🇴東京"
  expect(wrapText(s, 2, true, false)).toEqual({
    text: "e\u0301👩‍👩‍👦‍👦\n🇳🇴東\n京",
    lines: 3,
    longest: 2,
  })
})
test("accepts local decimal digits only for the line limit", () => {
  for (const [lang, raw] of [
    ["ar", "٧٢"],
    ["hi", "७२"],
    ["th", "๗๒"],
    ["ja", "７２"],
  ] as const)
    expect(lineWidth(raw, lang)).toBe(72)
  for (const invalid of [
    "0",
    "-5",
    "1.1",
    "10,000",
    "10001",
    "1e2",
    "",
    "０".repeat(1000) + "１",
  ])
    expect(lineWidth(invalid, "en")).toBeNull()
  expect(lineWidth("10000", "en")).toBe(10000)
})
test("updates settings, downloads the full output and suppresses stale results on errors", async () => {
  render(<TextWrapper lang="en" messages={m} />)
  const field = (label: string) => screen.getByLabelText(label)
  const click = (label: string) =>
    fireEvent.click(screen.getByRole("button", { name: label }))
  const fill = (label: string, value: string) =>
    fireEvent.change(field(label), { target: { value } })
  click(m.example)
  expect(field(m.source)).toHaveProperty("value", m.sample)
  click(m.clear)
  expect(field(m.source)).toHaveProperty("value", "")
  fill(m.width, "5")
  fill(m.source, "abc\nd\nabcdefg")
  fireEvent.click(field(m.split))
  fireEvent.click(field(m.reflow))
  expect(field(m.result)).toHaveProperty("value", "abc d\nabcdefg")
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("wrapped-text.txt")
  expect(await blob.text()).toBe("abc d\nabcdefg")
  fill(m.width, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(field(m.result)).toHaveProperty("value", "")
  click(m.clear)
  click(m.example)
  expect(field(m.width)).toHaveProperty("value", "72")
  expect(field(m.result)).toHaveProperty(
    "value",
    wrapText(m.sample, 72, false, true).text
  )
  fill(m.width, "80")
  fill(m.source, "x".repeat(100001))
  expect(screen.getByRole("alert").textContent).toBe(m.tooLong)
})
test("limits only the preview of large results", async () => {
  render(<TextWrapper lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.width), { target: { value: "1" } })
  fireEvent.change(screen.getByLabelText(m.source), {
    target: { value: "x".repeat(2000) + "y" },
  })
  const preview = screen.getByLabelText(m.result)
  expect(preview).toHaveProperty("value", "x\n".repeat(1999) + "x")
  expect(screen.getByText(m.limited.replace("{limit}", "2,000"))).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.download }))
  const [blob] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(await blob.text()).toBe("x\n".repeat(2000) + "y")
})
