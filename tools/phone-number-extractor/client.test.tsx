import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { extractPhones } from "./core/extract"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("requires an international calling code by default and handles localized digits", () => {
  expect(extractPhones("020 7946 0958\n202-555-0148\n2025-02-20")).toEqual([])
  expect(
    extractPhones("＋１ ２０２ ５５５ ０１４８\n\u2066+٤٤ ٢٠ ٧٩٤٦ ٠٩٥٨\u2069")
  ).toEqual(["+12025550148", "+442079460958"])
})
test("separates spreadsheet cells while retaining explicit extensions", () => {
  expect(
    extractPhones("2025550148,2025550149;2025550147\t(202) 555-0146", "US")
  ).toEqual(["+12025550148", "+12025550149", "+12025550147", "+12025550146"])
  expect(
    extractPhones(
      "+1 202-555-0148 ext. 23\n+1 202-555-0148 x24\ntel:+12025550148;ext=25"
    )
  ).toEqual([
    "+12025550148 ext. 23",
    "+12025550148 ext. 24",
    "+12025550148 ext. 25",
  ])
})
test("preserves explicit extensions after punctuation and normalizes local digits", () => {
  expect(extractPhones("+12025550148, anexo ٠١")).toEqual([
    "+12025550148 ext. 01",
  ])
  expect(
    extractPhones(
      "+12025550148, ext. ٢٣\n+12025550148, x۲۴\ntel:+12025550148;ext=２５\n+१ २०२ ५५५ ०१४८; ext. ๒๖\n+๑ ๒๐๒ ๕๕๕ ๐๑๔๘"
    )
  ).toEqual([
    "+12025550148 ext. 23",
    "+12025550148 ext. 24",
    "+12025550148 ext. 25",
    "+12025550148 ext. 26",
    "+12025550148",
  ])
})
const field = (name: string) =>
  screen.getByRole<HTMLTextAreaElement>("textbox", { name })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("updates existing source on region changes and deduplicates by number and extension", () => {
  render(<Tool lang="en" messages={m} />)
  const input = field(m.input)
  fireEvent.change(input, {
    target: {
      value:
        "020 7946 0958\n+44 20 7946 0958\n+1 202 555 0148\n020 7946 0958 x5",
    },
  })
  const output = field(m.output)
  expect(output.value).toBe("+442079460958\n+12025550148")
  fireEvent.change(screen.getByLabelText(m.region), { target: { value: "GB" } })
  expect(output.value).toBe("+442079460958\n+12025550148\n+442079460958 ext. 5")
  expect(screen.getByRole("status").textContent).toBe("Found 4 · Listed 3")
  fireEvent.click(screen.getByRole("checkbox"))
  expect(output.value.split("\n")).toHaveLength(4)
})
test("copies and downloads the displayed list and clears stale output on overflow", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  click(m.example)
  const output = field(m.output)
  expect(output.value).toBe("+12025550148\n+442079460958")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(output.value)
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("phone-numbers.txt")
  expect(await blob.text()).toBe(output.value)
  const input = field(m.input)
  fireEvent.change(input, { target: { value: m.sample.padEnd(50001) } })
  expect(output.value).toBe("")
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  expect(input.getAttribute("aria-invalid")).toBe("true")
  click(m.clear)
  expect(input.value).toBe("")
  expect(document.activeElement).toBe(input)
})
