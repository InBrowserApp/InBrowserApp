import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Splitter from "./client"
import { probeAudio, splitAudio } from "./media"
import messages from "./messages/en.json"

vi.mock("./media", () => ({ probeAudio: vi.fn(), splitAudio: vi.fn() }))
vi.mock("@workspace/archive/write-zip", () => ({ createZip: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const album = new File([], "album.wav")
const sampleCue =
  'FILE "album.wav" WAVE\n  TRACK 01 AUDIO\n    TITLE "First Song"\n    INDEX 01 00:00:00\n  TRACK 02 AUDIO\n    TITLE "Second Song"\n    INDEX 01 00:01:37'
const cue = new File([sampleCue], "album.cue")
const info = { format: "wav", depth: 16, rate: 44100, samples: 150000 } as const
const outputs = [
  new File(["a"], "01 - First Song.wav"),
  new File(["b"], "02.wav"),
]

beforeEach(() => {
  vi.resetAllMocks()
  vi.mocked(probeAudio).mockResolvedValue(info)
  vi.mocked(splitAudio).mockResolvedValue(outputs)
})
afterEach(cleanup)

function mount() {
  const { container } = render(<Splitter messages={messages} lang="en" />)
  const input = container.querySelector('input[type="file"]')!
  return (...files: File[]) => fireEvent.change(input, { target: { files } })
}

it("previews, splits, and downloads tracks and ZIP", async () => {
  const pick = mount()
  expect(screen.getByRole("button", { name: messages.chooseFile })).toBeTruthy()
  pick(album)
  expect(screen.getByText(messages.waitingCue)).toBeTruthy()
  pick(cue)
  await screen.findByText("Second Song")
  expect(screen.getAllByText("0:01.49")).toHaveLength(2)
  fireEvent.click(screen.getByRole("button", { name: messages.split }))
  await screen.findByText(messages.ready)
  fireEvent.click(screen.getByRole("button", { name: /Download 01/ }))
  expect(downloadBlob).toHaveBeenCalledWith(outputs[0], outputs[0]!.name)

  const zip = new Blob(["zip"])
  vi.mocked(createZip).mockResolvedValue(zip)
  const downloadAll = screen.getByRole("button", { name: messages.downloadAll })
  fireEvent.click(downloadAll)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(zip, "album - tracks.zip")
  )
  fireEvent.click(downloadAll)
  expect(createZip).toHaveBeenCalledOnce()
  expect(downloadBlob).toHaveBeenCalledTimes(3)
})

it("preserves the cue on invalid input and refreshes after a correction", async () => {
  const pick = mount()
  pick(cue)
  expect(screen.getByText(messages.waitingAudio)).toBeTruthy()
  pick(new File([], "album.mp3"))
  expect(screen.getByRole("alert").textContent).toBe(messages.fileTypes)
  vi.mocked(probeAudio).mockResolvedValueOnce(null)
  pick(album)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.audioError
  )
  vi.mocked(probeAudio).mockResolvedValueOnce({ ...info, samples: 5000 })
  pick(new File([], "short.wav"))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.outOfRange
  )
  pick(album)
  expect(
    await screen.findByRole("table", { name: messages.trackList })
  ).toBeTruthy()
  expect(screen.queryByRole("alert")).toBeNull()
  pick(new File(["bad"], "broken.cue"))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidCue
  )
})

it("updates legacy text encoding before splitting", async () => {
  const pick = mount()
  const text = new TextEncoder().encode(
    sampleCue.replace("First Song", "\u00a0")
  )
  const utf8 = text.indexOf(0xc2)
  const encoded = new Uint8Array([
    ...text.slice(0, utf8),
    0x93,
    0xfa,
    ...text.slice(utf8 + 2),
  ])
  pick(album, new File([encoded], "legacy.cue"))
  const encoding = await screen.findByRole("combobox", {
    name: messages.cueEncoding,
  })
  await screen.findByText("“ú")
  fireEvent.change(encoding, { target: { value: "shift_jis" } })
  await screen.findByText("日")
})

it("cancels a split and permits retries after split or ZIP failure", async () => {
  const pick = mount()
  pick(album, cue)
  const start = await screen.findByRole("button", { name: messages.split })
  let complete: (value: File[]) => void = () => {}
  vi.mocked(splitAudio).mockImplementationOnce(
    async (_file, _audio, _cue, _tracks, _signal, progress) => {
      progress(2)
      return new Promise((resolve) => {
        complete = resolve
      })
    }
  )
  fireEvent.click(start)
  await screen.findByText("Splitting track 2 of 2…")
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  complete(outputs)
  expect(screen.queryByText(messages.ready)).toBeNull()
  vi.mocked(splitAudio).mockRejectedValueOnce(new Error("split"))
  fireEvent.click(start)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.splitError
  )
  fireEvent.click(start)
  const downloadAll = await screen.findByRole("button", {
    name: messages.downloadAll,
  })
  vi.mocked(createZip).mockRejectedValueOnce(new Error("zip"))
  fireEvent.click(downloadAll)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.zipError)
  expect(screen.getByRole("button", { name: /Download 01/ })).toBeTruthy()
})
