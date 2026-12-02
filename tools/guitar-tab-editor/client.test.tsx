import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import GuitarTabEditor from "./client"
import messages from "./messages/en.json"
import { playTab } from "./playback"

vi.mock("./playback", () => ({ playTab: vi.fn() }))

function cell(bar = 1, step = 1, string = 1) {
  return screen.getByRole<HTMLInputElement>("textbox", {
    name: `Bar ${bar}, position ${step}, string ${string}`,
  })
}

function button(name: string) {
  return screen.getByRole("button", { name })
}

beforeEach(() => localStorage.clear())
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

describe("guitar tab editor", () => {
  it("enters and erases a fret, navigates cells, and undoes an edit", () => {
    render(<GuitarTabEditor messages={messages} language="en" />)
    act(() => cell().focus())
    fireEvent.change(cell(), { target: { value: "12" } })
    expect(cell().value).toBe("12")
    fireEvent.change(cell(), { target: { value: "25" } })
    expect(cell().value).toBe("12")
    fireEvent.change(cell(), { target: { value: "3x" } })
    expect(cell().value).toBe("12")
    fireEvent.keyDown(cell(), { key: "ArrowRight" })
    expect(document.activeElement).toBe(cell(1, 2))
    fireEvent.keyDown(cell(1, 2), { key: "ArrowDown" })
    expect(document.activeElement).toBe(cell(1, 2, 2))
    fireEvent.keyDown(cell(1, 2, 2), { key: "Enter" })
    expect(document.activeElement).toBe(cell(1, 3, 2))
    fireEvent.keyDown(cell(), { key: "Delete" })
    expect(cell().value).toBe("")
    fireEvent.click(button("Undo"))
    expect(cell().value).toBe("12")
  })

  it("restores the draft after remounting and undoes removing a bar", () => {
    const { unmount } = render(
      <GuitarTabEditor messages={messages} language="en" />
    )
    fireEvent.click(button("Add bar"))
    fireEvent.change(cell(3), { target: { value: "24" } })
    fireEvent.change(screen.getByLabelText("Tuning"), {
      target: { value: "dropD" },
    })
    fireEvent.click(button("Remove last bar"))
    fireEvent.click(button("Undo"))
    unmount()

    render(<GuitarTabEditor messages={messages} language="en" />)
    expect(cell(3).value).toBe("24")
    expect((screen.getByLabelText("Tuning") as HTMLSelectElement).value).toBe(
      "dropD"
    )
    fireEvent.click(button("New tab"))
    expect(screen.queryByRole("group", { name: "Bar 2" })).toBeNull()
    expect(cell(1, 1, 6).value).toBe("")
  })

  it("uses the chosen tempo, stops playback and recovers from audio errors", async () => {
    const close = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal(
      "AudioContext",
      class {
        close = close
      }
    )
    vi.mocked(playTab)
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("Audio blocked"))
    render(<GuitarTabEditor messages={messages} language="en" />)
    const tempo = screen.getByLabelText<HTMLInputElement>("Tempo (BPM)")
    fireEvent.change(tempo, { target: { value: "150" } })
    fireEvent.blur(tempo)
    fireEvent.change(tempo, { target: { value: "500" } })
    fireEvent.blur(tempo)
    expect(tempo.value).toBe("150")
    fireEvent.click(button("Play"))
    expect(playTab).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ tempo: 150 }),
      expect.any(AbortSignal),
      expect.any(Function),
      expect.any(Function)
    )
    fireEvent.click(button("Stop"))
    expect(close).toHaveBeenCalledOnce()
    fireEvent.click(button("Play"))
    expect((await screen.findByRole("alert")).textContent).toBe(
      messages.audioError
    )
    expect((button("Play") as HTMLButtonElement).disabled).toBe(false)
  })
})
