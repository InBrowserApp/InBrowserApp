import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import AudioEqualizer from "./client"
import { decode, equalize, presets } from "./core/eq"
import m from "./messages/en.json"

vi.mock("./core/eq", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./core/eq")>()),
  decode: vi.fn(),
  equalize: vi.fn(),
}))
const audio = {} as AudioBuffer
function setup() {
  const { container } = render(<AudioEqualizer messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([], "a.mp3")] },
    })
}
afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})
it("uses preset and manual values and removes the download when settings change", async () => {
  vi.mocked(decode).mockResolvedValue(audio)
  vi.mocked(equalize)
    .mockResolvedValueOnce({ output: new Blob(), reduction: 2.12 })
    .mockRejectedValueOnce(new Error())
  setup()
  fireEvent.click(screen.getByText(m.example))
  fireEvent.click(await screen.findByText(m.voice))
  fireEvent.change(screen.getByRole("slider", { name: "80 Hz" }), {
    target: { value: "-5" },
  })
  fireEvent.click(screen.getByText(m.apply))
  expect((await screen.findByRole("link")).getAttribute("download")).toBe(
    "chime-equalized.wav"
  )
  expect(equalize).toHaveBeenCalledWith(audio, [-5, ...presets.voice.slice(1)])
  expect(screen.getByText(m.reduction.replace("{db}", "2.1"))).toBeTruthy()
  fireEvent.click(screen.getByText(m.flat))
  expect(screen.queryByRole("link")).toBeNull()
  fireEvent.click(screen.getByText(m.apply))
  await screen.findByText(m.error)
})
it("ignores stale decodes and reports unsupported or broken files", async () => {
  let finish!: (value: AudioBuffer) => void
  vi.mocked(decode)
    .mockReturnValueOnce(
      new Promise<AudioBuffer>((resolve) => {
        finish = resolve
      })
    )
    .mockResolvedValueOnce("unsupported")
    .mockRejectedValueOnce(new Error())
  const pick = setup()
  pick()
  pick()
  await screen.findByText(m.unsupported)
  await act(async () => finish(audio))
  expect(screen.queryByRole("slider")).toBeNull()
  pick()
  await screen.findByText(m.error)
})
