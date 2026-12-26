import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import { downloadBlob } from "@workspace/ui/lib/download-blob"
import NumberExtractor from "./client"
import m from "./messages/en.json"
import { extractors } from "./core/extract"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const field = (name: string) =>
  screen.getByRole<HTMLTextAreaElement>("textbox", { name })

test("keeps long IDs, decimal digits from multiple scripts, repeated values and zeros", () => {
  const long = "000123456789012345678901"
  expect(extractors.digits(`A007 B12 A007 ${long} ٣٤ １２ 𝟘𝟠`)).toEqual([
    "007",
    "12",
    "007",
    long,
    "٣٤",
    "１２",
    "𝟘𝟠",
  ])
  expect(extractors.digits("nothing")).toEqual([])
})
test("interprets only the selected separators and preserves precision", () => {
  expect(extractors.point("-1,234.50 +.75 −0.50 123,456,789.0 ٣.٥")).toEqual([
    "-1,234.50",
    "+.75",
    "−0.50",
    "123,456,789.0",
    "٣.٥",
  ])
  expect(extractors.comma("-1.234,50 +,75 −0,50 123.456.789,0 ٣,٥")).toEqual([
    "-1.234,50",
    "+,75",
    "−0,50",
    "123.456.789,0",
    "٣,٥",
  ])
  expect(extractors.point("3-5 2026-12-15 A-12 2e3 -7 1, 234 12,3456")).toEqual(
    [
      "3",
      "5",
      "2026",
      "12",
      "15",
      "12",
      "2",
      "3",
      "-7",
      "1",
      "234",
      "12",
      "3456",
    ]
  )
  expect(extractors.point("...")).toEqual([])
  expect(extractors.comma("...")).toEqual([])
})
test("changing modes and removing exact duplicates keeps the source and exports the shown column", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<NumberExtractor lang="en" messages={m} />)
  const input = field(m.input)
  const output = field(m.output)
  fireEvent.click(button(m.example))
  expect(output.value).toBe("007\n12\n3\n50\n007")
  fireEvent.click(screen.getByText(m.point))
  expect(output.value).toBe("007\n12\n-3.50\n007")
  fireEvent.click(screen.getByRole("checkbox", { name: m.unique }))
  expect(output.value).toBe("007\n12\n-3.50")
  expect(input.value).toBe(m.sample)
  fireEvent.change(input, { target: { value: "007 7 007 -3,50" } })
  fireEvent.click(screen.getByText(m.comma))
  const expected = "007\n7\n-3,50"
  expect(output.value).toBe(expected)
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(expected)
  fireEvent.click(button(m.download))
  const [file, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("numbers.txt")
  expect(await file.text()).toBe(expected)
})
test("clears results on oversized input or no matches and recovers on edit", () => {
  render(<NumberExtractor lang="en" messages={m} />)
  const edit = (value: string) =>
    fireEvent.change(field(m.input), { target: { value } })
  edit("a".repeat(99999) + "8")
  expect(field(m.output).value).toBe("8")
  edit("0".repeat(100001))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  expect(button(m.copy).disabled).toBe(true)
  edit("nothing")
  expect(screen.getByRole("status").textContent).toBe(m.none)
  expect(button(m.download).disabled).toBe(true)
  fireEvent.click(button(m.clear))
  expect(field(m.input).value).toBe("")
})
