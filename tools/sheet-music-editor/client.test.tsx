import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import abcjs, { type TuneObjectArray } from "abcjs"
import SheetMusicEditor from "./client"
import messages from "./messages/en.json"
import { playScore } from "./playback"

vi.mock("./playback", () => ({ playScore: vi.fn() }))
vi.mock("abcjs", () => ({ default: { renderAbc: vi.fn() } }))

const draftKey = "inbrowser.sheet-music-editor.v1"
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const select = (name: string) => screen.getByLabelText<HTMLSelectElement>(name)

beforeEach(() => {
  localStorage.clear()
  vi.mocked(abcjs.renderAbc).mockImplementation((host, source) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
    const event = document.createElementNS(svg.namespaceURI, "g")
    event.setAttribute("class", "abcjs-note")
    svg.append(event)
    if (host instanceof HTMLElement) host.replaceChildren(svg)
    const body = source.lastIndexOf("\n", source.length - 2) + 1
    return [
      {
        getSelectableArray: () => [
          { svgEl: event, absEl: { abcelem: { startChar: body } } },
        ],
      },
    ] as unknown as TuneObjectArray
  })
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

describe("sheet music editor", () => {
  it("adds notes and rests at the cursor, edits a selected note and undoes removal", () => {
    render(<SheetMusicEditor messages={messages} language="en" />)
    fireEvent.click(button("New score"))
    expect(button("Play").disabled).toBe(true)
    fireEvent.change(select("Octave"), { target: { value: "3" } })
    fireEvent.click(button("C♯3"))
    expect(select("Select a note or rest").value).toBe("0")
    fireEvent.click(button("Rest"))
    expect(select("Note").value).toBe("rest")
    fireEvent.change(select("Select a note or rest"), {
      target: { value: "0" },
    })
    fireEvent.change(select("Note"), { target: { value: "64" } })
    const [, editLength] = screen.getAllByLabelText("Note length")
    fireEvent.change(editLength!, { target: { value: "eighth" } })
    fireEvent.click(button("G3"))
    expect(
      [...select("Select a note or rest").options].map((x) => x.text)
    ).toEqual(["—", "1. E4", "2. G3", "3. Rest"])
    fireEvent.click(button("Remove"))
    expect(select("Select a note or rest").options).toHaveLength(3)
    fireEvent.click(button("Undo"))
    expect(select("Select a note or rest").options).toHaveLength(4)
    fireEvent.change(select("Select a note or rest"), {
      target: { value: "0" },
    })
    expect(
      (screen.getAllByLabelText("Note length")[1] as HTMLSelectElement).value
    ).toBe("eighth")
  })

  it("keeps the score across remounting, including clef and valid tempo", () => {
    const { unmount } = render(
      <SheetMusicEditor messages={messages} language="en" />
    )
    const tempo = screen.getByLabelText<HTMLInputElement>("Tempo (BPM)")
    fireEvent.change(tempo, { target: { value: "130" } })
    fireEvent.blur(tempo)
    fireEvent.change(tempo, { target: { value: "350" } })
    fireEvent.blur(tempo)
    fireEvent.change(select("Clef"), { target: { value: "bass" } })
    unmount()
    render(<SheetMusicEditor messages={messages} language="en" />)
    expect(select("Clef").value).toBe("bass")
    expect(screen.getByLabelText<HTMLInputElement>("Tempo (BPM)").value).toBe(
      "130"
    )
    expect(localStorage.getItem(draftKey)).toContain('"tempo":130')
  })

  it("starts and stops audio and allows recovery from an audio error", async () => {
    const close = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal(
      "AudioContext",
      class {
        close = close
      }
    )
    vi.mocked(playScore)
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("Blocked"))
    render(<SheetMusicEditor messages={messages} language="en" />)
    fireEvent.click(button("Play"))
    const onNote = vi.mocked(playScore).mock.calls[0]![3]
    act(() => onNote(0))
    expect(
      document.querySelector("[data-active]")?.getAttribute("data-event")
    ).toBe("0")
    fireEvent.click(button("Stop"))
    expect(close).toHaveBeenCalledOnce()
    expect(document.querySelector("[data-active]")).toBeNull()
    fireEvent.click(button("Play"))
    expect((await screen.findByRole("alert")).textContent).toBe(
      messages.audioError
    )
  })
})
