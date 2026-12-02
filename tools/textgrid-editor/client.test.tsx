import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readRecording } from "./audio"
import TextGridEditor from "./client"
import messages from "./messages/en.json"

vi.mock("./audio", () => ({ readRecording: vi.fn() }))
vi.mock("@workspace/ui/lib/use-object-url", () => ({
  useObjectUrl: () => null,
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

function labels() {
  return screen.getAllByRole<HTMLTextAreaElement>("textbox", {
    name: /^Label at /,
  })
}

async function openAudio(name: string, duration: number) {
  const file = new File([], name, { type: "audio/wav" })
  vi.mocked(readRecording).mockResolvedValueOnce({ file, duration, peaks: [] })
  fireEvent.change(screen.getByLabelText(messages.openAudio), {
    target: { files: [file] },
  })
  await screen.findByRole("button", { name: messages.newGrid })
  await waitFor(() => expect(screen.queryByText(messages.loading)).toBeNull())
}

describe("TextGrid sessions", () => {
  it("uses the recording duration after an edited example or blank TextGrid", async () => {
    render(<TextGridEditor lang="en" messages={messages} />)
    fireEvent.click(screen.getByRole("button", { name: messages.tryExample }))
    expect(labels()).toHaveLength(4)
    fireEvent.change(labels()[1]!, { target: { value: "A sample edit" } })

    await openAudio("first.wav", 12)
    const cursor = screen.getByRole("spinbutton", { name: messages.cursor })
    expect(cursor.getAttribute("max")).toBe("12")
    expect(labels().map((label) => label.value)).toEqual([""])

    await openAudio("second.wav", 8)
    expect(screen.getByRole("spinbutton").getAttribute("max")).toBe("8")
    expect(labels().map((label) => label.value)).toEqual([""])
  })

  it("preserves deliberately edited annotations when audio is replaced", async () => {
    render(<TextGridEditor lang="en" messages={messages} />)
    await openAudio("first.wav", 2.4)
    fireEvent.change(labels()[0]!, { target: { value: "Hello again" } })

    await openAudio("matching.wav", 2.4)

    expect(labels().map((label) => label.value)).toEqual(["Hello again"])
  })

  it("retains multiline imported labels until the user starts a blank grid", async () => {
    render(<TextGridEditor lang="en" messages={messages} />)
    const source = [
      'File type = "ooTextFile short"',
      'Object class = "TextGrid"',
      "",
      "1",
      "12",
      "<exists>",
      "1",
      '"IntervalTier"',
      '"Words"',
      "1",
      "12",
      "1",
      "1",
      "12",
      '"line one\nline two"',
      "",
    ].join("\n")
    fireEvent.change(screen.getByLabelText(messages.openGrid), {
      target: { files: [new File([source], "imported.TextGrid")] },
    })
    await screen.findByText("imported.TextGrid", { exact: true })
    await openAudio("matching.wav", 12)
    expect(screen.getByRole<HTMLInputElement>("spinbutton").value).toBe("1")

    const label = labels()[0]!
    expect(label.value).toBe("line one\nline two")
    fireEvent.change(label, { target: { value: "line one!\nline two" } })
    fireEvent.click(screen.getByRole("button", { name: messages.download }))
    const [file] = vi.mocked(downloadBlob).mock.calls[0]!
    expect(await file.text()).toContain('"line one!\nline two"')

    fireEvent.click(screen.getByRole("button", { name: messages.newGrid }))
    const cursor = screen.getByRole<HTMLInputElement>("spinbutton")
    expect(cursor.value).toBe("0")
    expect(cursor.getAttribute("max")).toBe("12")
    expect(labels().map((entry) => entry.value)).toEqual([""])
    expect(screen.queryByText("imported.TextGrid", { exact: true })).toBeNull()
  })
})
