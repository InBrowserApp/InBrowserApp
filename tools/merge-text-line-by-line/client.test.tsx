import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import MergeTextLineByLine from "./client"
import { merge } from "./merge"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("pairs by line number, preserving blanks, duplicates and spaces", () => {
  expect(merge("  a\r\n  a\r\n雪\r\n", "🚀\r\rC", "|")).toEqual({
    first: 3,
    second: 3,
    limit: false,
    text: "  a|🚀\n  a|\n雪|C",
  })
  expect(merge("a", "b\nc", "$&").text).toBe("a$&b\n$&c")
  expect(merge("a\nb", "c", "\t").text).toBe("a\tc\nb\t")
  expect(merge("a\n\n", "b", "").text).toBe("ab\n\n")
  expect(merge("\n", "\n", "").text).toBe("\n")
  expect(merge("", "a", "").text).toBe("")
})
test("bounds rows and separator expansion without returning partial results", () => {
  expect(merge("x\n".repeat(100000), "b", "-".repeat(32)).first).toBe(100000)
  const stars = "🚀".repeat(32)
  expect(merge("a", "b", stars).text).toBe("a" + stars + "b")
  expect(merge("a".repeat(999999) + "🚀", "b", "").limit).toBe(false)
  for (const result of [
    merge("a", "b", stars + "🚀"),
    merge("x\n".repeat(100001), "b", ""),
    merge("c", "x".repeat(1000001), ""),
    merge("c", "d", "-".repeat(33)),
  ])
    expect(result).toMatchObject({ limit: true, text: "" })
})
test("edits, swaps, copies, downloads and clears", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<MergeTextLineByLine messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const result = () =>
    screen.getByLabelText<HTMLTextAreaElement>(m.result).value
  click(m.example)
  expect(result()).toBe("A01 - Blue\nA02 - \nA03 - Red")
  click(m.swap)
  const column = screen.getByLabelText<HTMLTextAreaElement>(m.first)
  const paste = (value: string) =>
    fireEvent.paste(column, { clipboardData: { getData: () => value } })
  expect(paste("X")).toBe(true)
  edit(m.first, "y".repeat(100_002))
  column.setSelectionRange(1, 100_002)
  expect(paste("")).toBe(true)
  expect(paste("B")).toBe(false)
  expect(column.value).toBe("yB")
  edit(m.first, "Sam")
  edit(m.second, "Li\nLiu")
  screen.getByText(m.different)
  edit(m.delimiter, "-".repeat(33))
  screen.getByText(m.limit)
  edit(m.delimiter, "/")
  expect(result()).toBe("Sam/Li\n/Liu")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "tab" } })
  click(m.copy)
  await screen.findByText(m.copied)
  expect(write).toHaveBeenCalledWith("Sam\tLi\n\tLiu")
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "merged.txt")
  click(m.clear)
  screen.getByText(m.empty)
})
test("shortens only the preview at a character boundary", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<MergeTextLineByLine messages={m} lang="en" />)
  const first = "a".repeat(19999)
  fireEvent.change(screen.getByLabelText(m.first), {
    target: { value: first + "🚀" },
  })
  fireEvent.change(screen.getByLabelText(m.second), { target: { value: "b" } })
  screen.getByText(m.preview)
  expect(screen.getByLabelText<HTMLTextAreaElement>(m.result).value).toBe(first)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(write).toHaveBeenCalledWith(first + "🚀 b")
})
