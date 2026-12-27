import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Tool from "./client"
import { repeatText } from "./repeat"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("keeps blocks intact, counting only separators between copies", () => {
  expect(repeatText(" A\nB\n", "3", " | ", "en").text).toBe(
    " A\nB\n |  A\nB\n |  A\nB\n"
  )
  expect(repeatText("😀", "1", "--", "en")).toEqual({
    bytes: 4,
    text: "😀",
    preview: "😀",
  })
  expect(repeatText("", "3", "x", "en")).toEqual({})
})
test("reads localized whole counts and rejects fractions and out-of-range counts", () => {
  for (const [locale, count] of [
    ["ar", "٣"],
    ["hi", "३"],
    ["th", "๓"],
    ["ja", "３"],
  ] as const)
    expect(repeatText("x", count, "", locale).text).toBe("xxx")
  for (const count of ["", "0", "-1", "1.5", "1,000", "1e2", "100001", "no"])
    expect(repeatText("a", count, ",", "en").error).toBe("invalid")
})
test("checks UTF-8 bytes before repeating and avoids splitting surrogate pairs", () => {
  expect(repeatText("😀".repeat(128), "2048", "", "en").bytes).toBe(1048576)
  expect(repeatText("😀".repeat(128), "2048", " ", "en").error).toBe("large")
  expect(repeatText("a".repeat(1048577), "1", "", "en").error).toBe("large")
  expect(repeatText("a".repeat(9999) + "😀", "2", "", "en").preview).toBe(
    "a".repeat(9999)
  )
})
test("copies and exports even beyond the preview and disables stale actions", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Tool messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  click(m.example)
  const out = screen.getByLabelText<HTMLTextAreaElement>(m.result)
  expect(out.value).toBe("Go Go Go")
  change(screen.getByLabelText(m.input), "A")
  change(screen.getByRole("combobox"), "custom")
  expect(out.value).toBe("AAA")
  change(screen.getByLabelText(m.delimiter), "|")
  change(screen.getByLabelText(m.count), "100000")
  screen.getByText(m.preview)
  expect(out.value.length).toBe(10000)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(write).toHaveBeenCalledWith("A" + "|A".repeat(99999))
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.objectContaining({ size: 199999 }),
    "repeated.txt"
  )
  change(screen.getByLabelText(m.count), "0")
  screen.getByText(m.invalid)
  expect(out.value).toBe("")
  expect(
    screen.getByRole("button", { name: m.download }).hasAttribute("disabled")
  ).toBe(true)
  click(m.clear)
  expect(screen.queryByText(m.invalid)).toBeNull()
})
