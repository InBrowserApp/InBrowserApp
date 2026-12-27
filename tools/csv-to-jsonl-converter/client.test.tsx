import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { limit } from "./limit"
import { convert } from "./core/jsonl"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
beforeEach(() => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: { data: ReturnType<typeof convert> }) => void
      onerror!: () => void
      terminate() {}
      postMessage(args: Parameters<typeof convert>) {
        if (args[0] === "worker failure") this.onerror()
        else this.onmessage({ data: convert(...args) })
      }
    }
  )
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
test("downloads complete JSONL and suppresses stale results after errors", async () => {
  render(<Tool messages={m} lang="en" />)
  const output = () =>
    (screen.getByLabelText(m.output) as HTMLTextAreaElement).value
  click(m.example)
  const input = screen.getByLabelText<HTMLTextAreaElement>(m.input)
  expect(document.activeElement).toBe(input)
  expect(input.selectionStart).toBe(0)
  expect(input.selectionEnd).toBe(input.value.length)
  expect(output()).toContain('"qty":"2"')
  fireEvent.click(screen.getByLabelText(m.infer))
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("records.jsonl")
  expect(await blob.text()).toBe(
    '{"sku":"001","title":"Tea, green","qty":2}\n{"sku":"002","title":"Coffee","qty":0}\n'
  )
  edit(m.input, "a;b")
  screen.getByText(m.onlyHeader)
  expect(output()).toBe("")
  expect(
    screen.getByRole("button", { name: m.download }).hasAttribute("disabled")
  ).toBe(true)
  fireEvent.click(screen.getByLabelText(m.header))
  fireEvent.change(screen.getByRole("combobox"), { target: { value: ";" } })
  expect(screen.getByRole("option", { name: m.auto })).toBeTruthy()
  expect(output()).toBe('{"column1":"a","column2":"b"}\n')
  edit(m.input, "a;b\nx")
  expect(screen.getByRole("alert").textContent).toContain("Record 2")
  edit(m.input, "worker failure")
  screen.getByText(m.conversionError)
  edit(m.input, "x".repeat(limit + 1))
  screen.getByText(m.large)
  click(m.clear)
  expect(output()).toBe("")
})
test("handles UTF-8, bounds repeated headers and limits the visible preview", async () => {
  const { container } = render(<Tool messages={m} lang="en" />)
  function pick(file: File) {
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  }
  pick(new File(["a\tb\n" + "x\ty\n".repeat(1500)], "test.tsv"))
  await screen.findByText(m.preview)
  pick(new File(["x\n1"], "test.csv"))
  await screen.findByText("Records: 1 · Fields per record: 1")
  pick(new File([new Uint8Array([255])], "test.csv"))
  await screen.findByText(m.fileError)
  expect(screen.getByLabelText(m.input).getAttribute("aria-invalid")).toBe(
    "false"
  )
  click(m.close)
  expect(
    (screen.getByLabelText(m.output) as HTMLTextAreaElement).value
  ).toContain('{"x":"1"}')
  pick(new File([new Uint8Array(limit + 1)], "test.csv"))
  expect(screen.getByText(m.large)).toBeTruthy()
  edit(m.input, "x".repeat(6000) + "\n" + "a\n".repeat(1500))
  expect(screen.getByText(m.big)).toBeTruthy()
})

test("bounds large pastes while retaining the full source for conversion", async () => {
  render(<Tool messages={m} lang="en" />)
  const input = screen.getByLabelText(m.input) as HTMLTextAreaElement
  const paste = (value: string) =>
    fireEvent.paste(input, { clipboardData: { getData: () => value } })
  expect(paste("a")).toBe(true)
  const data = "x\n" + "a\n".repeat(10000)
  expect(paste(data)).toBe(false)
  expect(input.readOnly).toBe(true)
  expect(input.value.length).toBeLessThan(data.length)
  screen.getByText(m.inputPreview)
  click(m.download)
  expect(await vi.mocked(downloadBlob).mock.calls.at(-1)![0].text()).toBe(
    '{"x":"a"}\n'.repeat(10000)
  )
  click(m.clear)
  expect(input.readOnly).toBe(false)
})

test("describes both the locked preview and correction for large invalid inputs", () => {
  render(<Tool messages={m} lang="en" />)
  const input = screen.getByLabelText(m.input)
  edit(m.input, "a,a\n" + "1,2\n".repeat(5000))
  const ids = [screen.getByText(m.inputPreview).id, screen.getByText(m.keys).id]
  expect(input.getAttribute("aria-describedby")).toBe(ids.join(" "))
})

test("keeps emoji intact at both preview boundaries and in the full export", async () => {
  render(<Tool messages={m} lang="en" />)
  const a = "a".repeat(4093)
  const b = "b".repeat(12282)
  const value = a + "🎈" + b + "🎈the end"
  edit(m.input, "x\n" + value)
  expect(screen.getByLabelText<HTMLTextAreaElement>(m.input).value).toBe(
    "x\n" + a
  )
  expect(screen.getByLabelText<HTMLTextAreaElement>(m.output).value).toBe(
    '{"x":"' + a + "🎈" + b
  )
  click(m.download)
  const [blob] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(await blob.text()).toBe(JSON.stringify({ x: value }) + "\n")
})
