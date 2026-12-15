import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import ListRandomizer from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

const button = (name: string) => screen.getByRole("button", { name })
const output = () =>
  screen.getByRole<HTMLTextAreaElement>("textbox", { name: m.output })
const input = (count: number) =>
  screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: m.input.replace("{count}", String(count)),
  })

test("requires two entries and clears the old order on edit", () => {
  render(<ListRandomizer lang="en" messages={m} />)
  expect(button(m.shuffle)).toHaveProperty("disabled", true)
  expect(button(m.download)).toHaveProperty("disabled", true)
  fireEvent.change(input(0), { target: { value: "Sam\n " } })
  expect(screen.getByText(m.needMore)).toBeTruthy()
  expect(button(m.shuffle)).toHaveProperty("disabled", true)
  fireEvent.change(input(1), { target: { value: "Sam\n\nSam" } })
  fireEvent.click(button(m.shuffle))
  expect(output().value).toBe("Sam\nSam")
  expect(input(2).value).toBe("Sam\n\nSam")
  output().style.height = "340px"
  output().scrollTop = 120
  fireEvent.click(button(m.again))
  expect(output().style.height).toBe("340px")
  expect(output().scrollTop).toBe(0)
  expect(screen.getByRole("status").textContent).toBe("Shuffle 2")
  fireEvent.change(input(2), { target: { value: "Sam\nBen" } })
  expect(output().value).toBe("")
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(input(0))
  expect(input(0).value).toBe("")
})

test("toggling numbering leaves the draw intact and exports the selected format", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<ListRandomizer lang="en" messages={m} />)
  fireEvent.click(button(m.example))
  expect(input(5).value).toBe(m.items)
  fireEvent.click(button(m.shuffle))
  const plain = output().value
  expect(plain.split("\n").sort()).toEqual(m.items.split("\n").sort())
  const toggle = screen.getByRole("checkbox", { name: m.numbered })
  fireEvent.click(toggle)
  const numbered = plain
    .split("\n")
    .map((item, i) => String(i + 1) + ". " + item)
    .join("\n")
  expect(output().value).toBe(numbered)
  expect(screen.getByRole("status").textContent).toBe("Shuffle 1")
  fireEvent.click(button(m.copy))
  expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(numbered)
  fireEvent.click(button(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("shuffled-list.txt")
  expect(await blob.text()).toBe(numbered)
  fireEvent.click(toggle)
  expect(output().value).toBe(plain)
  expect(button(m.copy)).toBeTruthy()
})
