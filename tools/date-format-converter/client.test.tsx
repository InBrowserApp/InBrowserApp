// @vitest-environment jsdom
import { fireEvent, cleanup, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { convert, formats, type Order } from "./core/dates"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
const read = (text: string, order: Order = "auto") =>
  convert(text, order, "YYYY-MM-DD", "en")
test("recognizes unambiguous dates without inferring the order of other rows", () => {
  expect(read(" 29/2/2024\r\n\r12.31.2025\n2026-3-1\n01/01/2023\n")).toEqual({
    count: 4,
    output: "2024-02-29\n\n2025-12-31\n2026-03-01\n2023-01-01\n",
  })
  expect(read("29/02/2024\n\n3/4/2026")).toEqual({
    error: "ambiguous",
    line: 3,
  })
  expect(read("3/4/2026", "dmy").output).toBe("2026-04-03")
  expect(read("3/4/2026", "mdy").output).toBe("2026-03-04")
  expect(read("\n  \n")).toEqual({ count: 0, output: "" })
})
test("rejects silent rollovers, mixed separators, times, and malformed years", () => {
  for (const text of [
    "2023-02-29",
    "1900-02-29",
    "31/04/2024",
    "00/3/2024",
    "01/02/03",
    "2024/1-2",
    "2024-1-1 00:00",
    "0000-01-01",
    "20/1/001",
    "2024-010-12",
    "45292",
    "2024-01-01\t2024-02-01",
  ])
    expect(read(text).error).toBe("invalid")
  expect(read("2000-02-29\n0001-1-1\n9999-12-31").count).toBe(3)
  expect(read("2/29/2024", "dmy").error).toBe("invalid")
  expect(read("29/2/2024", "mdy").error).toBe("invalid")
})
test("requires explicit order for compact dates and round trips every numeric output", () => {
  expect(read("20240229").error).toBe("compact")
  for (const f of formats) {
    const s = convert("2024-02-29", "ymd", f, "en").output!
    if (f === "long") expect(s).toBe("February 29, 2024")
    else
      expect(
        read(s, f.startsWith("Y") ? "ymd" : f.startsWith("D") ? "dmy" : "mdy")
          .output
      ).toBe("2024-02-29")
  }
  expect(convert("2024-02-29", "auto", "long", "th").output).toContain("2024")
})
test("accepts fullwidth and local digits", () => {
  for (const s of [
    "２０２４／２／２９",
    "٢٠٢٤/٢/٢٩",
    "۲۰۲۴/۲/۲۹",
    "२०२४/२/२९",
    "๒๐๒๔/๒/๒๙",
  ])
    expect(read(s).output).toBe("2024-02-29")
})
test("bounds columns while allowing a trailing newline", () => {
  expect(read("2000-01-01\n".repeat(10000)).count).toBe(10000)
  expect(read("1\n".repeat(10001)).error).toBe("limit")
  expect(read("a".repeat(200001)).error).toBe("limit")
})
function setup() {
  render(<Client lang="en" messages={m} />)
  const input = screen.getByLabelText<HTMLTextAreaElement>(m.input)
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.output)
  const change = (value: string) =>
    fireEvent.change(input, { target: { value } })
  return { input, output, change }
}
test("blocks ambiguous export, resolves it and downloads the selected format", async () => {
  const { input, output, change } = setup()
  fireEvent.focus(input)
  expect(input.selectionEnd).toBe(input.value.length)
  change("03/04/2026")
  screen.getByText(m.ambiguous.replace("{line}", "1"))
  expect(output.value).toBe("")
  expect(screen.getByText(m.download).closest("button")!.disabled).toBe(true)
  fireEvent.change(screen.getByRole("combobox", { name: m.order }), {
    target: { value: "dmy" },
  })
  fireEvent.change(screen.getByRole("combobox", { name: m.format }), {
    target: { value: "YYYYMMDD" },
  })
  expect(output.value).toBe("20260403")
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("dates.txt")
  expect(await blob.text()).toBe("20260403")
  fireEvent.click(screen.getByText(m.clear))
  expect(input.value).toBe("")
  fireEvent.click(screen.getByText(m.example))
  expect(output.value).toContain("20240229")
  expect(screen.getByRole("combobox", { name: m.order })).toHaveProperty(
    "value",
    "dmy"
  )
})
test("rejects oversized paste without exporting stale results and synchronizes scrolling", () => {
  const { input, output, change } = setup()
  fireEvent.paste(input, {
    clipboardData: { getData: () => "\n".repeat(10001) },
  })
  screen.getByText(m.limit)
  expect(output.value).toBe("")
  fireEvent.scroll(output)
  fireEvent.paste(input, { clipboardData: { getData: () => "01/01/2026" } })
  change("2026-01-01\n".repeat(50))
  fireEvent.focus(input)
  fireEvent.scroll(input, { target: { scrollTop: 50 } })
  expect(output.scrollTop).toBe(50)
  fireEvent.scroll(output, { target: { scrollTop: 100 } })
  expect(input.scrollTop).toBe(100)
})
test("restores a selected example and outputs localized long dates", () => {
  const { input, output } = setup()
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  expect(input.selectionEnd).toBe(input.value.length)
  fireEvent.change(screen.getByRole("combobox", { name: m.format }), {
    target: { value: "long" },
  })
  expect(output.value).toContain("February 29, 2024")
  expect(output.dir).toBe("auto")
})
test("changes only an untouched sample and keeps local digits in visual order", () => {
  const { input, output, change } = setup()
  const choose = (value: string) =>
    fireEvent.change(screen.getByRole("combobox", { name: m.order }), {
      target: { value },
    })
  choose("mdy")
  expect(input.value).toContain("02/29/2024")
  choose("ymd")
  expect(input.value).toContain("2024-02-29")
  fireEvent.change(input, {
    target: { value: "\u200f٢٠٢٤-٠٢-٢٩", selectionStart: 8 },
  })
  expect(input.value).toBe("2024-02-29")
  expect(input.selectionStart).toBe(7)
  expect(output.value).toBe("2024-02-29")
  change("2024-03-05")
  choose("mdy")
  expect(input.value).toBe("2024-03-05")
  screen.getByRole("alert")
})
