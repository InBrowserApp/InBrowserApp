import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { parseMidi } from "midi-file"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import DrumMachine from "./client"
import m from "./messages/en.json"

const mock = vi.hoisted(() => ({
  create: vi.fn(),
  resume: vi.fn(),
  loop: vi.fn(),
  audition: vi.fn(),
  stop: vi.fn(),
  close: vi.fn(),
  download: vi.fn(),
}))
vi.mock("./audio", () => ({
  createDrumAudio: mock.create,
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({
  downloadBlob: mock.download,
}))

beforeEach(() => {
  vi.resetAllMocks()
  mock.create.mockImplementation(() => ({
    resume: mock.resume,
    loop: mock.loop,
    audition: mock.audition,
    close: mock.close,
  }))
  mock.resume.mockResolvedValue(undefined)
  mock.loop.mockReturnValue(mock.stop)
})
afterEach(cleanup)

function button(name: string) {
  return screen.getByRole("button", { name })
}
function cell(
  container: HTMLElement,
  drum: string,
  step: number,
  columns = 16
) {
  return container.querySelector<HTMLButtonElement>(
    `[data-columns="${columns}"][data-drum="${drum}"][data-step="${step - 1}"]`
  )!
}

it("plays the editable pattern, follows the playhead, and downloads chosen timing", async () => {
  const { container } = render(<DrumMachine messages={m} language="en" />)
  const group = screen.getByRole("group", { name: m.grid })
  expect(
    within(group).getAllByRole("button", { name: "Kick, step 1" })
  ).not.toHaveLength(0)
  fireEvent.click(button(m.play))
  await waitFor(() => expect(mock.loop).toHaveBeenCalledOnce())
  const [settings, showStep] = mock.loop.mock.calls[0]!
  act(() => showStep(4))
  expect(cell(container, "snare", 5).getAttribute("data-playhead")).toBe("true")
  fireEvent.change(screen.getByLabelText(m.tempo), { target: { value: "150" } })
  fireEvent.click(cell(container, "clap", 16))
  expect(mock.audition).not.toHaveBeenCalled()
  expect(settings()).toMatchObject({ tempo: 150 })
  expect(settings().pattern.clap[15]).toBe(true)

  fireEvent.click(button(m.download))
  const [file, filename] = mock.download.mock.calls[0]!
  const midi = parseMidi(new Uint8Array(await file.arrayBuffer()))
  expect(filename).toBe("drum-pattern.mid")
  expect(midi.tracks[0]?.[1]).toMatchObject({
    type: "setTempo",
    microsecondsPerBeat: 400000,
  })
  expect(midi.tracks[0]).toContainEqual(
    expect.objectContaining({ type: "noteOn", channel: 9, noteNumber: 39 })
  )
  fireEvent.click(button(m.stop))
  expect(mock.stop).toHaveBeenCalledOnce()
  expect(cell(container, "snare", 5).getAttribute("data-playhead")).toBe(
    "false"
  )
})

it("clears and loads a beat, supports keyboard navigation, and auditions new hits", async () => {
  const { container } = render(<DrumMachine messages={m} language="en" />)
  fireEvent.click(button(m.clear))
  expect(button(m.download).hasAttribute("disabled")).toBe(true)
  expect(cell(container, "kick", 1).getAttribute("aria-pressed")).toBe("false")
  const mobile = cell(container, "kick", 8, 8)
  fireEvent.keyDown(mobile, { key: "ArrowRight" })
  expect(document.activeElement).toBe(cell(container, "kick", 9, 8))
  fireEvent.click(cell(container, "kick", 9, 8))
  await waitFor(() => expect(mock.audition).toHaveBeenCalledWith("kick"))
  fireEvent.click(cell(container, "kick", 9, 8))
  expect(mock.audition).toHaveBeenCalledOnce()
  fireEvent.click(button(m.example))
  expect(cell(container, "kick", 1).getAttribute("aria-pressed")).toBe("true")
  const tempo = screen.getByLabelText(m.tempo) as HTMLInputElement
  fireEvent.change(tempo, { target: { value: "999" } })
  fireEvent.blur(tempo)
  expect(tempo.value).toBe("110")
})

it("can stop while audio is opening and can recover from audio errors", async () => {
  let release!: () => void
  mock.resume
    .mockReturnValueOnce(
      new Promise<void>((resolve) => {
        release = resolve
      })
    )
    .mockRejectedValueOnce(new Error("Audio unavailable"))
  const { unmount } = render(<DrumMachine messages={m} language="en" />)
  fireEvent.click(button(m.play))
  fireEvent.click(button(m.stop))
  await act(async () => release())
  expect(mock.loop).not.toHaveBeenCalled()
  fireEvent.click(button(m.play))
  await screen.findByText(m.soundError)
  fireEvent.click(button(m.play))
  await waitFor(() => expect(mock.loop).toHaveBeenCalledOnce())
  expect(screen.queryByText(m.soundError)).toBeNull()
  unmount()
  expect(mock.stop).toHaveBeenCalledOnce()
  expect(mock.close).toHaveBeenCalledOnce()
})

it("reports audio setup failure while keeping the edited beat and allowing another audition", async () => {
  mock.create.mockImplementationOnce(() => {
    throw new Error("Audio unavailable")
  })
  const { container } = render(<DrumMachine messages={m} language="en" />)
  const first = cell(container, "clap", 1)
  fireEvent.click(first)
  expect((await screen.findByRole("alert")).textContent).toBe(m.soundError)
  expect(first.getAttribute("aria-pressed")).toBe("true")

  const second = cell(container, "clap", 2)
  fireEvent.click(second)
  await waitFor(() => expect(mock.audition).toHaveBeenCalledWith("clap"))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(second.getAttribute("aria-pressed")).toBe("true")
})

it("keeps playback status when an earlier audition fails", async () => {
  let rejectAudition!: (error: Error) => void
  mock.resume.mockReturnValueOnce(
    new Promise<void>((_resolve, reject) => {
      rejectAudition = reject
    })
  )
  const { container } = render(<DrumMachine messages={m} language="en" />)
  fireEvent.click(cell(container, "clap", 1))
  fireEvent.click(button(m.play))
  await waitFor(() => expect(mock.loop).toHaveBeenCalledOnce())

  await act(async () => rejectAudition(new Error("Audition unavailable")))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(button(m.stop)).toBeTruthy()
})
