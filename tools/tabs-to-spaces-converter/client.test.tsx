import { renderToString } from "react-dom/server"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Converter from "./client"
import { convert, inputLimit } from "./core/tabs"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
test("advances to the next tab stop and resets after either line ending", () => {
  const text = " \tA\tB\r\n\t\t\rname\t42\n\n"
  expect(convert(text, 4, true, true)).toEqual({
    output: "    A\tB\r\n        \rname\t42\n\n",
    count: 3,
  })
  expect(convert(text, 4, false, true)).toEqual({
    output: "    A   B\r\n        \rname    42\n\n",
    count: 5,
  })
  expect(convert("😀\t猫\t", 3, false, true).output).toBe("😀  猫  ")
})
test("shortens runs while preserving ordinary word spaces and incomplete stops", () => {
  expect(convert("      a    b\n   \n", 4, true, false)).toEqual({
    output: "\t  a    b\n   \n",
    count: 1,
  })
  expect(convert("abc d   e\n\t        ", 4, false, false)).toEqual({
    output: "abc d\te\n\t\t\t",
    count: 3,
  })
  for (let width = 2; width <= 8; width++) {
    const input = "   \t  a      b  \r\n\t         \t \n"
    const compressed = convert(input, width, false, false).output
    expect(convert(compressed, width, false, true).output).toBe(
      convert(input, width, false, true).output
    )
  }
  expect(convert("\t".repeat(inputLimit), 8, false, true).output.length).toBe(
    8 * inputLimit
  )
})
test("switches direction and scope, downloads real tabs, and recovers from oversize input", async () => {
  render(<Converter lang="en" messages={m} />)
  const input = screen.getByLabelText(m.source) as HTMLTextAreaElement
  const output = screen.getByLabelText(m.result) as HTMLTextAreaElement
  const edit = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  expect(input.selectionStart).toBe(0)
  expect(input.selectionEnd).toBe(input.value.length)
  expect(output.value).toContain("        log()")
  click(m.clear)
  expect(document.activeElement).toBe(input)
  edit(input, "AB\tC")
  screen.getByText(m.unchanged)
  fireEvent.click(screen.getByRole("checkbox", { name: m.leading }))
  expect(output.value).toBe("AB  C")
  edit(screen.getByLabelText(m.width), "3")
  expect(output.value).toBe("AB C")
  edit(screen.getByLabelText(m.direction), "compress")
  edit(input, "   AB    C")
  expect(output.value).toBe("\tAB\t\tC")
  click(m.download)
  const [blob, file] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(await blob.text()).toBe(output.value)
  expect(file).toBe("converted.txt")
  edit(input, "x".repeat(inputLimit + 1))
  screen.getByText(m.limit)
  expect(output.value).toBe("")
  click(m.clear)
  click(m.example)
  expect(output.value).toContain("\t\tlog()")
})

test("keeps pasted code, direction and width selected before hydration", () => {
  const view = <Converter lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(view)
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  edit(m.direction, "compress")
  edit(m.width, "2")
  edit(m.source, "    test")
  render(view, { container, hydrate: true })
  const output = screen.getByLabelText(m.result) as HTMLTextAreaElement
  expect(output.value).toBe("\t\ttest")
  edit(m.width, "4")
  expect(output.value).toBe("\ttest")
})
