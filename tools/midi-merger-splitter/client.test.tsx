import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { unzipSync } from "fflate"
import { parseMidi } from "midi-file"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import MidiMergerSplitter from "./client"
import MergePanel from "./merge-panel"
import SplitPanel from "./split-panel"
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
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

function button(name: string) {
  return [...container.querySelectorAll("button")].find(
    (button) =>
      button.textContent === name || button.getAttribute("aria-label") === name
  )!
}

async function click(name: string) {
  await act(async () => button(name).click())
}

async function add(file: File) {
  const input = container.querySelector('input[type="file"]')!
  Object.defineProperty(input, "files", { value: [file], configurable: true })
  await act(async () =>
    input.dispatchEvent(new Event("change", { bubbles: true }))
  )
}

describe("MIDI browser panels", () => {
  it("renders tabs in the site's direction", () => {
    act(() => root.render(<MidiMergerSplitter lang="en" messages={messages} />))
    expect(
      container.querySelector("[data-slot=tabs]")?.getAttribute("dir")
    ).toBe("ltr")
    act(() => root.render(<MidiMergerSplitter lang="ar" messages={messages} />))
    expect(
      container.querySelector("[data-slot=tabs]")?.getAttribute("dir")
    ).toBe("rtl")
  })

  it("merges in the visible order and keeps invalid files until the user removes them", async () => {
    act(() => root.render(<MergePanel lang="en" messages={messages} />))
    await click(messages.example)
    await click("Move Ending.mid up")
    await add(new File(["broken"], "Broken.mid"))
    expect(button(messages.mergeDownload).disabled).toBe(true)
    expect(container.textContent).toContain(messages.unreadable)
    await click("Remove Broken.mid")
    expect(button(messages.mergeDownload).disabled).toBe(false)

    await click(messages.mergeDownload)
    const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
    expect(name).toBe("merged.mid")
    const output = parseMidi(new Uint8Array(await blob.arrayBuffer()))
    const notes = output.tracks.flatMap((track) =>
      track.filter((event) => event.type === "noteOn")
    )
    expect(notes.map(({ noteNumber }) => noteNumber)).toEqual([67, 60])
  })

  it("downloads one editable part or a ZIP with every part", async () => {
    act(() => root.render(<SplitPanel messages={messages} />))
    await add(new File(["broken"], "Broken.mid"))
    expect(container.textContent).toContain(messages.unreadable)
    act(() => root.render(null))
    act(() => root.render(<SplitPanel messages={messages} />))
    await click(messages.splitExample)
    expect(container.textContent).toContain("Melody")
    expect(container.textContent).toContain("Bass")
    await click("Download MIDI Track 1")
    await click(messages.zip)
    const [midi, midiName] = vi.mocked(downloadBlob).mock.calls[0]!
    const [zip, zipName] = vi.mocked(downloadBlob).mock.calls[1]!
    expect(midiName).toBe("Two-part example-track-1.mid")
    expect(zipName).toBe("Two-part example-parts.zip")
    const bytes = unzipSync(new Uint8Array(await zip.arrayBuffer()))
    expect(Object.keys(bytes)).toEqual([
      "Two-part example-track-1.mid",
      "Two-part example-track-2.mid",
    ])
    expect(bytes[midiName]).toEqual(new Uint8Array(await midi.arrayBuffer()))
  })
})
