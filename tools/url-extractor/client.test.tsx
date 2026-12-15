import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import { downloadBlob } from "@workspace/ui/lib/download-blob"
import UrlExtractor from "./client"
import m from "./messages/en.json"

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

test("extracts as you type and clears stale results without losing the source", () => {
  render(<UrlExtractor lang="en" messages={m} />)
  const input = field(m.input)
  const output = field(m.output)
  expect(button(m.copy).disabled).toBe(true)
  output.scrollTop = 80
  fireEvent.paste(input)
  expect(output.scrollTop).toBe(0)
  const text = "See <https://example.org> and https://example.org/."
  fireEvent.change(input, { target: { value: text } })
  expect(output.value).toBe("https://example.org\nhttps://example.org/")
  expect(input.value).toBe(text)
  expect(screen.queryByRole("link")).toBeNull()
  fireEvent.change(input, { target: { value: "no address here" } })
  expect(output.value).toBe("")
  expect(screen.getByRole("status").textContent).toBe(m.none)
  expect(button(m.download).disabled).toBe(true)
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(input)
  expect(input.value).toBe("")
  expect(screen.getByRole("status").textContent).toBe("")
})

test("keeps the first occurrence and exports exactly the displayed list in either mode", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<UrlExtractor lang="en" messages={m} />)
  fireEvent.click(button(m.example))
  const toggle = screen.getByRole("checkbox", { name: m.unique })
  const first = "https://example.org/guide"
  const list = first + "\nwww.example.org/news?id=7#today"
  for (const [index, expected] of [list, list + "\n" + first].entries()) {
    if (index) {
      field(m.output).scrollTop = 80
      fireEvent.click(toggle)
      expect(field(m.output).scrollTop).toBe(0)
    }
    expect(field(m.input).value).toBe(m.sample)
    expect(field(m.output).value).toBe(expected)
    expect(screen.getByRole("status").textContent).toBe(
      "Found 3 · Listed " + (index + 2)
    )
    fireEvent.click(button(m.copy))
    expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
    expect(writeText).toHaveBeenLastCalledWith(expected)
    fireEvent.click(button(m.download))
    const [file, name] = vi.mocked(downloadBlob).mock.calls[index]!
    expect(name).toBe("urls.txt")
    expect(await file.text()).toBe(expected)
  }
})
