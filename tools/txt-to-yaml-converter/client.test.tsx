import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { load } from "js-yaml"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"
import { maxBytes } from "./core/convert"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
function setup() {
  const { container } = render(<Client messages={m} />)
  const input = screen.getByLabelText<HTMLTextAreaElement>(m.input)
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.output)
  const open = (file: File) =>
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [file] },
    })
  return { input, output, open }
}
test("converts a file in both modes and downloads with its name", async () => {
  const { input, output, open } = setup()
  fireEvent.click(screen.getByText(m.example))
  expect(load(output.value)).toEqual(["001", "true", "North: blue"])
  open(new File(["001\r\n\r\ntrue\r\n"], "Names.txt"))
  await waitFor(() => expect(input.value).toBe("001\n\ntrue\n"))
  expect(load(output.value)).toEqual(["001", "true"])
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "block" } })
  expect(load(output.value)).toBe(input.value)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("Names.yaml")
  expect(await blob.text()).toBe(output.value)
  open(new File([new Uint8Array([255])], "bad.txt"))
  await screen.findByText(m.readError)
  expect(load(output.value)).toBe(input.value)
  input.select()
  fireEvent.paste(input)
  fireEvent.change(input, { target: { value: "new" } })
  fireEvent.click(screen.getByText(m.download))
  expect(downloadBlob).toHaveBeenLastCalledWith(expect.any(Blob), "text.yaml")
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(input)
  expect(output.value).toBe("")
})
test("hides stale output on bad imports and lets edits cancel a pending read", async () => {
  const { input, output, open } = setup()
  for (const data of ["", "a\0b", new Uint8Array([255])]) {
    open(new File([data], "bad.txt"))
    await screen.findByText(m.readError)
    expect(output.value).toBe("")
    fireEvent.click(screen.getByText(m.clear))
  }
  open(new File(["a".repeat(maxBytes + 1)], "big.txt"))
  screen.getByText(m.limit)
  let finish!: (data: ArrayBuffer) => void
  open({
    size: 1,
    arrayBuffer: () =>
      new Promise<ArrayBuffer>((r) => {
        finish = r
      }),
  } as File)
  screen.getByText(m.reading)
  fireEvent.change(input, { target: { value: "fresh" } })
  finish(new TextEncoder().encode("old").buffer)
  await Promise.resolve()
  expect(load(output.value)).toEqual(["fresh"])
})
