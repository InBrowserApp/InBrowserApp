import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import SupToSrt from "./client"
import messages from "./messages/en.json"
import { openPgs } from "./pgs"
import { recognize } from "./recognize"
import type { SubtitleTrack } from "./pgs"

vi.mock("./pgs", () => ({ openPgs: vi.fn() }))
vi.mock("./recognize", () => ({ recognize: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const file = new File([], "clip.sup")
const parsed: SubtitleTrack = {
  cues: [
    { index: 1, start: 1023, end: 3017 },
    { index: 4, start: 4263, end: null },
  ],
  image: vi
    .fn()
    .mockImplementation((index) =>
      index === 1
        ? { width: 1, height: 1, data: new Uint8ClampedArray(4) }
        : undefined
    ),
  dispose: vi.fn(),
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    putImageData: vi.fn(),
    fillRect: vi.fn(),
  } as never)
  vi.mocked(openPgs).mockResolvedValue(parsed)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function setup() {
  const { container } = render(<SupToSrt messages={messages} lang="en" />)
  const input = container.querySelector("input[type=file]")!
  return (selected: File = file) =>
    fireEvent.change(input, { target: { files: [selected] } })
}

it("recognizes, reviews the original frame, and exports edited text at the original times", async () => {
  const open = setup()
  vi.mocked(recognize).mockImplementation(
    async (_source, _, _lang, _signal, start, text) => {
      start(0)
      text({ position: 0, text: "An OCR mistkae" })
    }
  )
  open()
  const run = await screen.findByRole("button", { name: messages.recognize })
  fireEvent.click(run)
  await screen.findByText("1 of 2 subtitles have text.")
  const editor = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: messages.text,
  })
  expect(editor.value).toBe("An OCR mistkae")
  expect(screen.getByRole("img", { name: messages.sourceImage })).toBeTruthy()
  fireEvent.change(editor, { target: { value: "An OCR mistake" } })
  fireEvent.click(screen.getByRole("button", { name: messages.next }))
  expect(screen.getByText(messages.missingEnd)).toBeTruthy()
  expect(screen.getByText(messages.imageUnavailable)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.previous }))
  expect(editor.value).toBe("An OCR mistake")
  fireEvent.change(screen.getByRole("combobox", { name: messages.jump }), {
    target: { value: "1" },
  })
  fireEvent.change(editor, { target: { value: "Do not guess an end" } })
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("clip.srt")
  expect(await blob.text()).toBe(
    "1\n00:00:01,023 --> 00:00:03,017\nAn OCR mistake\n"
  )
})

it("retains recognized text on cancellation, then recognizes only empty captions on retry", async () => {
  const open = setup()
  open()
  const run = await screen.findByRole("button", { name: messages.recognize })
  let finish: () => void = () => {}
  vi.mocked(recognize).mockImplementationOnce(
    async (_source, _, _lang, _signal, start, text) => {
      start(0)
      text({ position: 0, text: "Visible after cancellation" })
      return new Promise((done) => {
        finish = done
      })
    }
  )
  fireEvent.click(run)
  await screen.findByText("Recognizing subtitle 1 of 2…")
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  await act(async () => finish())
  expect(
    screen.getByRole<HTMLTextAreaElement>("textbox", { name: messages.text })
      .value
  ).toBe("Visible after cancellation")
  vi.mocked(recognize).mockRejectedValueOnce(new Error("OCR failed"))
  fireEvent.click(run)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.ocrError)
  expect(vi.mocked(recognize).mock.calls[1]?.[1]).toEqual([
    { position: 1, cue: parsed.cues[1] },
  ])
})

it("handles corrupt and empty files and disposes a replaced source", async () => {
  const open = setup()
  vi.mocked(openPgs).mockRejectedValueOnce(new Error("parse"))
  open()
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.openError
  )
  vi.mocked(openPgs).mockResolvedValueOnce({ ...parsed, cues: [] })
  open()
  expect((await screen.findByRole("alert")).textContent).toBe(messages.noCues)
  open()
  await screen.findByRole("heading", { name: messages.review })
  open(new File([], "replacement.pgs"))
  await screen.findByRole("heading", { name: messages.review })
  expect(parsed.dispose).toHaveBeenCalledTimes(2)
})
