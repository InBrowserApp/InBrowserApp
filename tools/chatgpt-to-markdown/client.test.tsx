import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, it, expect, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/archive/write-zip", () => ({ createZip: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
class Reader {
  terminate = vi.fn()
  postMessage = vi.fn()
  onmessage!: (ev: { data: unknown }) => void
  onerror!: () => void
  onmessageerror!: () => void
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})
const note = (title: string, text = title) => ({
  title,
  file: new File([text], "0001-" + title + ".md"),
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
function setup() {
  const jobs: Reader[] = []
  vi.stubGlobal(
    "Worker",
    class extends Reader {
      constructor() {
        super()
        jobs.push(this)
      }
    }
  )
  const { container } = render(<Client messages={m} lang="en" />)
  return (filename = "chats.zip") => {
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [new File([], filename)] },
    })
    const reader = jobs.at(-1)!
    return {
      reader,
      reply: (data: unknown) => act(() => reader.onmessage({ data })),
    }
  }
}
it("filters the active preview only and exports all readable conversations", async () => {
  const { reply } = setup()()
  const notes = [note("Market"), note("Books", "x".repeat(31999) + "📚")]
  reply({ notes, skipped: 1 })
  await screen.findByDisplayValue("Market")
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(notes[0]!.file, notes[0]!.file.name)
  fireEvent.change(screen.getByLabelText(m.select), { target: { value: "1" } })
  await screen.findByText(m.partial)
  expect(screen.getByDisplayValue("x".repeat(31999))).toBeTruthy()
  const input = screen.getByRole("searchbox")
  fireEvent.change(input, { target: { value: "zzz" } })
  expect(screen.getByText(m.matches)).toBeTruthy()
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(input, { target: { value: "MaR" } })
  const archive = new Blob()
  vi.mocked(createZip)
    .mockRejectedValueOnce(Error())
    .mockImplementationOnce(async (_items, _level, _signal, progress) => {
      progress({ percent: 100, path: "Market.md" })
      return archive
    })
  click(m.all)
  await screen.findByText(m.failed)
  click(m.all)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(archive, "chatgpt-notes.zip")
  )
  expect(vi.mocked(createZip).mock.calls[0]![0]).toHaveLength(2)
  click(m.clear)
  expect(screen.queryByText(m.preview)).toBeNull()
})
it("ignores late worker events and recovers from invalid input or worker failure", () => {
  const open = setup()
  const first = open(),
    second = open()
  expect(first.reader.terminate).toHaveBeenCalled()
  first.reply("invalid")
  first.reader.onerror()
  expect(screen.getByText(m.reading)).toBeTruthy()
  second.reply("empty")
  expect(screen.getByRole("alert").textContent).toBe(m.empty)
  const next = open()
  act(() => next.reader.onerror())
  expect(screen.getByText(m.invalid)).toBeTruthy()
  const unreadable = open()
  act(() => unreadable.reader.onmessageerror())
  expect(screen.getByText(m.invalid)).toBeTruthy()
  vi.stubGlobal("Worker", undefined)
  open()
  expect(screen.getByText(m.invalid)).toBeTruthy()
})
it("stops a pending download and handles a failed preview", async () => {
  const open = setup()
  const bad = note("Unavailable")
  vi.spyOn(bad.file, "text").mockRejectedValue(Error())
  open().reply({ notes: [bad], skipped: 0 })
  await screen.findByText(m.invalid)
  vi.mocked(createZip)
    .mockResolvedValueOnce(new Blob())
    .mockRejectedValueOnce(Error())
  for (let i = 0; i < 2; i++) {
    open().reply({ notes: [note("One")], skipped: 0 })
    click(m.all)
    click(m.clear)
    await act(async () => {})
    expect(vi.mocked(createZip).mock.calls[i]![2].aborted).toBe(true)
    expect(downloadBlob).not.toHaveBeenCalled()
    expect(screen.queryByRole("alert")).toBeNull()
  }
})

it("ignores an abandoned note read when another selection is active", async () => {
  const open = setup()
  const slow = note("First")
  let fail!: (error: Error) => void
  const task = new Promise<string>((_, reject) => {
    fail = reject
  })
  vi.spyOn(slow.file, "text").mockReturnValue(task)
  open().reply({ notes: [slow, note("Next")], skipped: 0 })
  fireEvent.change(screen.getByLabelText(m.select), { target: { value: "1" } })
  await screen.findByDisplayValue("Next")
  await act(async () => {
    fail(Error())
  })
  expect(screen.queryByRole("alert")).toBeNull()
})
it("matches equivalent Unicode spellings without rewriting the note", async () => {
  const { reply } = setup()()
  const title = "Cafe\u0301"
  reply({ notes: [note("First"), note(title)], skipped: 0 })
  fireEvent.change(screen.getByRole("searchbox"), {
    target: { value: "CAFÉ" },
  })
  await screen.findByDisplayValue(title)
})

it("restores the selected note after a failed replacement and resets on success", async () => {
  const open = setup()
  open().reply({ notes: [note("One"), note("Two")], skipped: 0 })
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "Two" } })
  await waitFor(() =>
    expect(screen.getByLabelText<HTMLTextAreaElement>(m.preview).value).toBe(
      "Two"
    )
  )
  const bad = open("projects.json")
  expect(screen.queryByText(m.download)).toBeNull()
  bad.reply("invalid")
  expect(screen.getByRole("alert").textContent).toContain("projects.json")
  expect(screen.getByRole<HTMLInputElement>("searchbox").value).toBe("Two")
  await waitFor(() =>
    expect(screen.getByLabelText<HTMLTextAreaElement>(m.preview).value).toBe(
      "Two"
    )
  )
  open().reply({
    notes: [note("One", "New content"), note("Three")],
    skipped: 0,
  })
  await screen.findByDisplayValue("New content")
  expect(screen.getByRole<HTMLInputElement>("searchbox").value).toBe("")
})
