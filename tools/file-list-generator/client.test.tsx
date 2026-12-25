import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import { readCsvRows } from "@workspace/record-csv"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import FileListGenerator from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

function start() {
  const { container } = render(
    <FileListGenerator messages={messages} language="en" />
  )
  return container.querySelectorAll<HTMLInputElement>('input[type="file"]')
}

function file(path: string) {
  return Object.defineProperty(
    new File(["é"], path.split("/").at(-1)!, { lastModified: 1000 }),
    "webkitRelativePath",
    { value: path }
  )
}

test("preserves separate paths and exports metadata even when only names are shown", async () => {
  const [folder] = start()
  const open = vi.spyOn(folder!, "click").mockImplementation(() => {})
  fireEvent.click(screen.getByText(messages.folder))
  expect(open).toHaveBeenCalledOnce()
  const name = '=1,"報告".txt'
  fireEvent.change(folder!, {
    target: { files: [file("Project/10/" + name), file("Project/2/" + name)] },
  })
  const list = screen.getByRole("textbox") as HTMLTextAreaElement
  expect(list.value).toBe(`2/${name}\n10/${name}`)
  fireEvent.click(screen.getByRole("checkbox"))
  expect(list.value).toBe(`${name}\n${name}`)
  fireEvent.click(screen.getByText(messages.text))
  fireEvent.click(screen.getByText(messages.csv))
  const calls = vi.mocked(downloadBlob).mock.calls
  const [txt] = calls[0]!
  const [csv] = calls[1]!
  expect(await txt.text()).toBe(list.value)
  expect(readCsvRows(await csv.text())).toEqual([
    [messages.path, messages.name, messages.bytes, messages.modified],
    ...["2", "10"].map((dir) => [
      dir + "/" + name,
      "'" + name,
      "2",
      "1970-01-01T00:00:01.000Z",
    ]),
  ])
})

test("keeps the previous result on empty selection and resets on replacement", () => {
  const [folder, files] = start()
  const open = vi.spyOn(files!, "click").mockImplementation(() => {})
  fireEvent.click(screen.getByText(messages.files))
  expect(open).toHaveBeenCalledOnce()
  fireEvent.change(files!, {
    target: { files: [new File([], "a\nb"), new File([], "a\\nb")] },
  })
  fireEvent.change(folder!, { target: { files: [] } })
  expect(screen.getByRole("alert").textContent).toBe(messages.empty)
  expect(
    (screen.getByRole("textbox") as HTMLTextAreaElement).value
      .split("\n")
      .sort()
  ).toEqual(["a\\\\nb", "a\\nb"])
  expect(screen.queryByRole("checkbox")).toBeNull()
  fireEvent.change(folder!, { target: { files: [file("New/dir/new")] } })
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByDisplayValue("dir/new")).toBeTruthy()
  fireEvent.click(screen.getByText(messages.clear))
  expect(screen.queryByRole("textbox")).toBeNull()
})
