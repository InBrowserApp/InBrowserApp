import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import MusicXmlTransposer from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

let container: HTMLDivElement
let root: Root

beforeEach(() => {
  vi.clearAllMocks()
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  act(() => root.render(<MusicXmlTransposer messages={messages} />))
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

function clickButton(text: string) {
  const button = [...container.querySelectorAll("button")].find(
    (button) => button.textContent === text
  )!
  act(() => button.click())
}

function chooseFile(file: File) {
  const picker =
    container.querySelector<HTMLInputElement>('input[type="file"]')!
  Object.defineProperty(picker, "files", { value: [file], configurable: true })
  act(() => picker.dispatchEvent(new Event("change", { bubbles: true })))
}

async function submit() {
  const form = container.querySelector("form")!
  await act(async () =>
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }))
  )
}

describe("MusicXML transposer", () => {
  it("downloads the transposed editable example only after selecting a score", async () => {
    expect(
      container.querySelector<HTMLButtonElement>('button[type="submit"]')
        ?.disabled
    ).toBe(true)
    await submit()
    clickButton(messages.example)
    expect(
      container.querySelector<HTMLButtonElement>('button[type="submit"]')
        ?.disabled
    ).toBe(false)
    await submit()
    const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
    expect(name).toBe("Morning Steps (+2).musicxml")
    expect(blob.type).toBe("application/vnd.recordare.musicxml+xml")
    expect(await blob.text()).toContain("<fifths>2</fifths>")
  })

  it("keeps the selected score and lets the user recover from an error", async () => {
    chooseFile(new File(["<score-partwise/>"], "invalid.musicxml"))
    await submit()
    expect(container.querySelector('[role="alert"]')?.textContent).toBe(
      messages.invalidScore
    )
    expect(container.textContent).toContain("invalid.musicxml")
    expect(downloadBlob).not.toHaveBeenCalled()

    chooseFile(
      new File(
        [
          '<score-partwise><part id="P1"><measure number="1"><note><pitch><step>E</step><octave>4</octave></pitch></note></measure></part></score-partwise>',
        ],
        "valid.xml"
      )
    )
    expect(container.querySelector('[role="alert"]')).toBeNull()
    const field = container.querySelector<HTMLInputElement>(
      'input[name="semitones"]'
    )!
    field.value = "-2"
    await submit()
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "valid (-2).musicxml"
    )
  })
})
