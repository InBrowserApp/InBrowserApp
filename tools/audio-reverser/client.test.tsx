import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import AudioReverser from "./client"
import { reverseAudio } from "./core/reverse"
import m from "./messages/en.json"

vi.mock("./core/reverse", () => ({ reverseAudio: vi.fn() }))
const reverse = vi.mocked(reverseAudio)
function setup() {
  const { container } = render(<AudioReverser messages={m} />)
  return () =>
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [new File([], "song.mix.mp3")] },
    })
}
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  reverse.mockReset()
})

it("prepares a WAV, pauses the other player and tolerates missing preview codecs", async () => {
  reverse.mockResolvedValue(new Blob())
  setup()()
  const link = await screen.findByRole("link", { name: m.download })
  expect(link.getAttribute("download")).toBe("song.mix-reversed.wav")
  const original = screen.getByLabelText<HTMLAudioElement>(m.original)
  const reversed = screen.getByLabelText<HTMLAudioElement>(m.reversed)
  const pause = vi
    .spyOn(HTMLMediaElement.prototype, "pause")
    .mockImplementation(() => {})
  fireEvent.play(original)
  fireEvent.play(reversed)
  expect(pause.mock.instances).toEqual([reversed, original])
  fireEvent.error(original)
  expect(screen.getByText(m.noPreview)).toBeTruthy()
  expect(screen.getByRole("link")).toBe(link)
})

it("discards cancelled work and recovers from an unreadable file", async () => {
  let finish!: (result: Blob) => void
  reverse
    .mockReturnValueOnce(
      new Promise<Blob>((resolve) => {
        finish = resolve
      })
    )
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce("tooLong")
  const pick = setup()
  fireEvent.click(screen.getByText(m.example))
  await waitFor(() => expect(reverse).toHaveBeenCalledOnce())
  const [file, signal] = reverse.mock.calls[0]!
  expect(file.size).toBe(96044)
  fireEvent.click(screen.getByText(m.cancel))
  expect(signal.aborted).toBe(true)
  pick()
  await screen.findByText(m.error)
  await act(async () => finish(new Blob()))
  expect(screen.queryByRole("link")).toBeNull()
  pick()
  await screen.findByText(m.tooLong)
})
