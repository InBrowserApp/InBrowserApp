import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import { downloadBlob } from "@workspace/ui/lib/download-blob"

import FolderCompare from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

function start() {
  const { container } = render(
    <FolderCompare language="en" messages={messages} />
  )
  const inputs = container.querySelectorAll('input[type="file"]')
  const run = screen.getByRole("button", { name: messages.compare })
  return { baseline: inputs[0]!, current: inputs[1]!, run }
}

function file(path: string, text = path) {
  return Object.defineProperty(
    new File([text], path.split("/").at(-1)!),
    "webkitRelativePath",
    {
      value: path,
    }
  )
}

function pick(input: Element, ...files: File[]) {
  fireEvent.change(input, { target: { files } })
}

test("compares the two folders, filters the results and exports every change", async () => {
  const { baseline, current, run } = start()
  expect((run as HTMLButtonElement).disabled).toBe(true)
  const open = vi
    .spyOn(baseline as HTMLInputElement, "click")
    .mockImplementation(() => {})
  fireEvent.click(
    screen.getByRole("button", { name: "Baseline folder Choose folder" })
  )
  expect(open).toHaveBeenCalledOnce()
  pick(baseline, file("backup/removed.txt"), file("backup/data.csv", "01"))
  const selectedFolder = screen.getByRole("button", {
    name: "Baseline folder Change folder",
  })
  expect(
    document.getElementById(selectedFolder.getAttribute("aria-describedby")!)
      ?.textContent
  ).toBe("backupFiles: 2")
  pick(
    current,
    file('current/new/"file".txt'),
    file("current/data.csv", "02"),
    file("current/=sheet")
  )
  fireEvent.click(run)
  await screen.findByRole("table")

  fireEvent.click(screen.getByRole("button", { name: "Modified 1" }))
  expect(screen.queryByText('new/"file".txt')).toBeNull()
  expect(screen.getByText("data.csv")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.download }))

  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("folder-changes.csv")
  expect(await blob.text()).toBe(
    '\uFEFFRelative path,Change\r\n"\'=sheet",Added\r\ndata.csv,Modified\r\n"new/""file"".txt",Added\r\nremoved.txt,Removed\r\n'
  )

  pick(
    current,
    file("revision/removed.txt", "backup/removed.txt"),
    file("revision/data.csv", "01")
  )
  expect(screen.queryByRole("table")).toBeNull()
  fireEvent.click(run)
  expect(await screen.findByText(messages.noChanges)).toBeTruthy()
})

test("keeps the previous selection when a folder is invalid and lets users recover after a read failure", async () => {
  const { baseline, current, run } = start()
  const bad = file("baseline/a", "1")
  vi.spyOn(bad, "slice").mockImplementation(() => {
    throw new Error("unreadable")
  })
  pick(baseline, bad)
  pick(current, file("current/a", "2"))
  pick(current, new File(["sample"], "not-a-folder.txt"))
  expect(screen.getByRole("alert").textContent).toBe(messages.folderError)
  fireEvent.click(run)
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toBe(messages.readError)
  )

  pick(baseline, file("retry/b"))
  fireEvent.click(run)
  await screen.findByRole("table")
  fireEvent.click(screen.getByRole("button", { name: "Modified 0" }))
  expect(screen.getByText(messages.noMatches)).toBeTruthy()
})

test("reveals the rest of a long change list as requested", async () => {
  const { baseline, current, run } = start()
  pick(baseline, file("backup/old"))
  pick(
    current,
    ...Array.from({ length: 51 }, (_, index) => file(`new/file-${index}`))
  )
  fireEvent.click(run)
  await screen.findByRole("table")
  expect(screen.getAllByRole("row")).toHaveLength(51)
  fireEvent.click(screen.getByRole("button", { name: messages.showMore }))
  expect(screen.getAllByRole("row")).toHaveLength(53)
})

test("cancels an in-progress comparison without discarding the folder selections", async () => {
  const { baseline, current, run } = start()
  let finishReading!: (bytes: ArrayBuffer) => void
  const reading = new Promise<ArrayBuffer>((resolve) => {
    finishReading = resolve
  })
  const before = file("backup/a", "a")
  const chunk = new Blob(["a"])
  vi.spyOn(chunk, "arrayBuffer").mockReturnValueOnce(reading)
  vi.spyOn(before, "slice").mockReturnValue(chunk)
  pick(baseline, before)
  pick(current, file("current/a", "b"))
  fireEvent.click(run)
  expect(screen.getByText(messages.comparing)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect((run as HTMLButtonElement).disabled).toBe(false)
  fireEvent.click(run)
  await screen.findByRole("table")
  await act(async () => finishReading(new ArrayBuffer(1)))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByRole("table")).toBeTruthy()
})
