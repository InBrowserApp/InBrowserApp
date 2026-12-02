import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import ChordProgressionBuilder from "./client"
import messages from "./messages/en.json"
import { playProgression } from "./playback"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

vi.mock("./playback", () => ({ playProgression: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const picker = (name: string) => screen.getByLabelText<HTMLSelectElement>(name)
const chords = () => within(screen.getByRole("list")).getAllByRole("button")
const sequence = () =>
  chords().map((item) => item.querySelector("span")?.textContent)

beforeEach(() => localStorage.clear())
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

describe("chord progression builder", () => {
  it("adds and reorders chords, transposes by degree and undoes deletion", () => {
    render(<ChordProgressionBuilder messages={messages} language="en" />)
    expect(sequence()).toEqual(["C", "G", "Am", "F"])
    fireEvent.click(button("Add Dm"))
    expect(sequence()).toEqual(["C", "G", "Am", "F", "Dm"])
    expect(button("Move later").disabled).toBe(true)
    fireEvent.click(button("Move earlier"))
    expect(sequence()).toEqual(["C", "G", "Am", "Dm", "F"])
    fireEvent.click(button("Move later"))
    expect(sequence()).toEqual(["C", "G", "Am", "F", "Dm"])
    fireEvent.click(chords()[0]!)
    expect(button("Move earlier").disabled).toBe(true)
    fireEvent.click(button("Remove"))
    expect(sequence()).toEqual(["G", "Am", "F", "Dm"])
    fireEvent.click(button("Undo"))
    fireEvent.change(picker("Key"), { target: { value: "7" } })
    expect(sequence()).toEqual(["G", "D", "Em", "C", "Am"])
    fireEvent.change(picker("Scale"), { target: { value: "minor" } })
    expect(sequence()).toEqual(["Gm", "Dm", "E♭", "Cm", "Adim"])
  })

  it("persists settings, permits MIDI download, and can undo clearing", () => {
    const { unmount } = render(
      <ChordProgressionBuilder messages={messages} language="en" />
    )
    const tempo = screen.getByLabelText<HTMLInputElement>("Tempo (BPM)")
    fireEvent.change(tempo, { target: { value: "120" } })
    fireEvent.blur(tempo)
    fireEvent.change(tempo, { target: { value: "400" } })
    fireEvent.blur(tempo)
    fireEvent.change(picker("Beats per chord"), { target: { value: "4" } })
    fireEvent.click(screen.getByRole("checkbox", { name: "Loop" }))
    unmount()

    render(<ChordProgressionBuilder messages={messages} language="en" />)
    expect(screen.getByLabelText<HTMLInputElement>("Tempo (BPM)").value).toBe(
      "120"
    )
    expect(picker("Beats per chord").value).toBe("4")
    expect(
      screen.getByRole<HTMLInputElement>("checkbox", { name: "Loop" }).checked
    ).toBe(false)
    fireEvent.click(button("Download MIDI"))
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.objectContaining({ type: "audio/midi" }),
      "chord-progression.mid"
    )
    fireEvent.click(button("Clear"))
    expect(screen.queryByRole("list")).toBeNull()
    expect(button("Play").disabled).toBe(true)
    expect(button("Download MIDI").disabled).toBe(true)
    fireEvent.click(button("Undo"))
    expect(sequence()).toHaveLength(4)
  })

  it("updates the playhead, stops on edit and recovers from an audio failure", async () => {
    const close = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal(
      "AudioContext",
      class {
        close = close
      }
    )
    vi.mocked(playProgression)
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("Blocked"))
    render(<ChordProgressionBuilder messages={messages} language="en" />)
    fireEvent.click(button("Play"))
    act(() => vi.mocked(playProgression).mock.calls[0]![3](1))
    expect(chords()[1]!.getAttribute("aria-current")).toBe("step")
    fireEvent.click(button("Add C"))
    expect(close).toHaveBeenCalledOnce()
    expect(chords()[1]!.getAttribute("aria-current")).toBeNull()
    fireEvent.click(button("Play"))
    expect((await screen.findByRole("alert")).textContent).toBe(
      messages.audioError
    )
  })
})
