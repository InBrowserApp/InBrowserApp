import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import PodcastChapterGenerator from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const input = () => screen.getByLabelText<HTMLTextAreaElement>(messages.input)
const output = () =>
  screen.getByLabelText<HTMLTextAreaElement>(messages.showNotes)
const change = (value: string) =>
  fireEvent.change(input(), { target: { value } })
const generate = () =>
  fireEvent.click(screen.getByRole("button", { name: messages.generate }))
const setup = () =>
  render(<PodcastChapterGenerator messages={messages} language="en" />)

it("generates the example, copies notes and downloads a Podcasting 2.0 JSON file", async () => {
  setup()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.generate })
      .disabled
  ).toBe(true)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  generate()
  expect(output().value).toContain("00:02:15 The story behind the episode")
  expect(screen.getByText("Chapters ready: 4")).toBeTruthy()
  expect(screen.queryByText(messages.notesRules)).toBeNull()

  const writeText = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue()
  fireEvent.click(screen.getByRole("button", { name: messages.copy }))
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(output().value))
  expect(await screen.findByText(messages.copied)).toBeTruthy()

  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("chapters.json")
  expect(blob.type).toBe("application/json+chapters")
  expect(JSON.parse(await blob.text())).toMatchObject({
    version: "1.2.0",
    chapters: [
      { startTime: 0 },
      { startTime: 135 },
      { startTime: 522 },
      { startTime: 906 },
    ],
  })
})

it("withholds exports on errors, keeps input for edits and clears old results", () => {
  setup()
  change("Start here\n1:20 Topic")
  generate()
  expect(screen.getByText(messages.fixErrors)).toBeTruthy()
  expect(screen.getByText("Line 1 · " + messages.invalidTimestamp)).toBeTruthy()
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
  expect(input().value).toBe("Start here\n1:20 Topic")

  change("1:20 Topic")
  expect(screen.queryByText(messages.fixErrors)).toBeNull()
  generate()
  expect(output().value).toBe("00:01:20 Topic")
  expect(screen.getByText(messages.notesRules)).toBeTruthy()

  change("0:00 Introduction\n1:20 Topic")
  expect(screen.queryByLabelText(messages.showNotes)).toBeNull()
  generate()
  expect(screen.getByText(messages.notesRules)).toBeTruthy()
})
