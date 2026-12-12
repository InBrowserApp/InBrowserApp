import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import ChecksumVerifier from "./client"
import * as checksum from "./core/checksum"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const digest = "a".repeat(64)
const tab = (name: string) =>
  fireEvent.mouseDown(screen.getByRole("tab", { name }), {
    button: 0,
    ctrlKey: false,
  })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
function setup() {
  render(<ChecksumVerifier lang="en" messages={m} />)
  tab(m.batch)
  const editor = screen.getByLabelText<HTMLTextAreaElement>(m.checksumList)
  const [folder, files, list] = editor
    .closest('[role="tabpanel"]')!
    .querySelectorAll("input")
  const select = (input: HTMLInputElement, file: File) =>
    fireEvent.change(input, { target: { files: [file] } })
  return {
    editor,
    submit: screen.getByRole("button", { name: m.verifyFiles }),
    paste: (value: string) => fireEvent.change(editor, { target: { value } }),
    open: (file: File) => select(list!, file),
    choose: (file: File) => select(files!, file),
    folder: (file: File) => select(folder!, file),
  }
}
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("compares nested files, shows issues and downloads even the filtered and paginated rows", async () => {
  vi.spyOn(checksum, "hashFile").mockResolvedValue(digest)
  const { folder, open, submit } = setup()
  const nested = new File(["contents"], "file.txt")
  Object.defineProperty(nested, "webkitRelativePath", {
    value: "Root/docs/file.txt",
  })
  click(m.chooseFolder)
  folder(nested)
  expect(screen.getByText("Root")).toBeTruthy()
  const text = [
    digest + "  docs/file.txt",
    digest + "  =test",
    ...Array.from({ length: 40 }, (_, i) => digest + "  missing" + i),
  ].join("\r\n")
  click(m.loadList)
  open(new File([text], "SHA256SUMS"))
  await waitFor(() => expect(submit).toHaveProperty("disabled", false))
  fireEvent.click(submit)
  await screen.findByText(m.downloadReport)
  expect(screen.queryByText("missing39")).toBeNull()
  click(m.showMore)
  expect(screen.getByText("missing39")).toBeTruthy()
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.queryByText("docs/file.txt")).toBeNull()
  tab(m.single)
  tab(m.batch)
  expect(screen.getByRole("checkbox")).toHaveProperty("checked", true)
  click(m.downloadReport)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("checksum-report.csv")
  const report = await blob.text()
  expect(report).toContain("docs/file.txt")
  expect(report).toContain("'=test")
  expect(report).toContain("missing39")
})
test("retains manual input but prevents verification against a stale list after a failed import", async () => {
  const { editor, open, paste, choose, submit } = setup()
  const text = digest + "  file"
  paste(text)
  open(new File([new Uint8Array([255])], "SHA256SUMS"))
  expect((await screen.findByRole("alert")).textContent).toBe(m.listError)
  click(m.chooseFiles)
  choose(new File([], "file"))
  expect(editor.value).toBe(text)
  expect(submit).toHaveProperty("disabled", true)
  paste(text + "\nbad line\n# next")
  fireEvent.click(submit)
  expect((await screen.findByRole("alert")).textContent).toBe(
    m.invalidLine.replace("{line}", "2")
  )
  expect(editor.value.slice(editor.selectionStart, editor.selectionEnd)).toBe(
    "bad line"
  )
  paste(text)
  expect(screen.queryByRole("alert")).toBeNull()
  expect(submit).toHaveProperty("disabled", false)
})
test("cancels a running batch and keeps the chosen files for retry", async () => {
  vi.spyOn(checksum, "hashFile")
    .mockImplementationOnce((_, __, signal, progress) => {
      progress(50)
      return new Promise((_, reject) =>
        signal.addEventListener("abort", () => reject(signal.reason))
      )
    })
    .mockResolvedValue("b".repeat(64))
  const { choose, paste, submit } = setup()
  choose(new File(["data"], "file"))
  paste(digest + "  file")
  fireEvent.click(submit)
  expect(screen.getByRole("progressbar")).toHaveProperty("value", 50)
  click(m.cancel)
  expect(screen.queryByRole("progressbar")).toBeNull()
  fireEvent.click(submit)
  await screen.findByText(m.downloadReport)
  expect(screen.getAllByText(m.different).length).toBe(2)
})
