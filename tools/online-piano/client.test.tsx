import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { parseMidi } from "midi-file"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import OnlinePiano from "./client"
import m from "./messages/en.json"

const fake = vi.hoisted(() => ({
  resume: vi.fn(async () => {}),
  sound: vi.fn(),
  playLive: vi.fn(),
  loadTake: vi.fn(),
  play: vi.fn(),
  cancel: vi.fn(),
  click: vi.fn(() => vi.fn()),
  release: vi.fn(),
  close: vi.fn(),
  download: vi.fn(),
  score: vi.fn(),
  renderScore: vi.fn(),
  pdf: vi.fn(),
}))
vi.mock("./audio", () => ({
  loadSound: vi.fn(async () => ({})),
  openPianoAudio: () => ({
    context: { currentTime: 0 },
    resume: fake.resume,
    setSound: fake.sound,
    playLive: fake.playLive,
    loadTake: fake.loadTake,
    click: fake.click,
    releaseAll: fake.release,
    close: fake.close,
  }),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({
  downloadBlob: fake.download,
}))
vi.mock("@workspace/midi-notation", () => ({ midiToMusicXml: fake.score }))
vi.mock("@workspace/score-export/musicxml", () => ({
  renderMusicXmlPages: fake.renderScore,
  renderMusicXmlScore: async (file: File) => ({
    pages: await fake.renderScore(file),
  }),
}))
vi.mock("@workspace/score-export", () => ({ exportScore: fake.pdf }))

function button(name: string) {
  return screen.getByRole("button", { name })
}
function key(key: string, code = `Key${key.toUpperCase()}`) {
  fireEvent.keyDown(window, { key, code })
  fireEvent.keyUp(window, { key, code })
}
function start() {
  fireEvent.click(button(m.record))
}
function stop() {
  fireEvent.click(button(m.stopRecording))
}

beforeEach(() => {
  vi.clearAllMocks()
  fake.play.mockReturnValue(fake.cancel)
  fake.loadTake.mockResolvedValue(fake.play)
  fake.score.mockReturnValue({ xml: "<score-partwise />" })
  fake.renderScore.mockResolvedValue([
    document.createElementNS("http://www.w3.org/2000/svg", "svg"),
  ])
  fake.pdf.mockResolvedValue({
    blob: new Blob(["PDF"]),
    filename: "piano-recording.pdf",
  })
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it("plays and records a chord, then downloads MIDI and a previewable score", async () => {
  const { container } = render(<OnlinePiano messages={m} language="en" />)
  fireEvent.change(screen.getByLabelText(m.tempo), { target: { value: "96" } })
  fireEvent.click(screen.getByRole("switch", { name: m.metronome }))
  start()
  for (const letter of ["a", "d", "g"]) {
    fireEvent.keyDown(window, {
      key: letter,
      code: `Key${letter.toUpperCase()}`,
    })
  }
  expect(container.querySelectorAll("[data-active=true]")).toHaveLength(3)
  fireEvent.blur(window)
  expect(container.querySelectorAll("[data-active=true]")).toHaveLength(0)
  expect(fake.click).toHaveBeenCalled()
  expect(fake.release).toHaveBeenCalled()
  stop()
  expect(document.activeElement).toBe(
    screen.getByRole("heading", { name: m.recordingResult })
  )
  fireEvent.click(button(m.play))
  await waitFor(() => expect(fake.play).toHaveBeenCalledOnce())
  fireEvent.click(button(m.stopPlayback))
  expect(fake.cancel).toHaveBeenCalledOnce()
  fireEvent.click(button(m.downloadMidi))
  const [blob, filename] = fake.download.mock.calls[0]!
  expect(filename).toBe("piano-recording.mid")
  const track = parseMidi(new Uint8Array(await blob.arrayBuffer())).tracks[0]!
  expect(track[0]).toMatchObject({
    type: "setTempo",
    microsecondsPerBeat: 625000,
  })
  expect(
    track
      .filter((event) => event.type === "noteOn")
      .map((event) => event.noteNumber)
  ).toEqual([60, 64, 67])

  const details = container.querySelector("details")!
  details.open = true
  fireEvent(details, new Event("toggle"))
  await screen.findByRole("region", { name: m.score })
  fireEvent.change(screen.getByLabelText(m.grid), { target: { value: "8" } })
  await waitFor(() =>
    expect(fake.score).toHaveBeenLastCalledWith(
      expect.any(Uint8Array),
      8,
      m.takeTitle,
      m.part
    )
  )
  await screen.findByRole("region", { name: m.score })
  fireEvent.click(button(m.downloadXml))
  fireEvent.click(button(m.downloadPdf))
  await waitFor(() =>
    expect(fake.download.mock.calls.map((call) => call[1])).toContain(
      "piano-recording.pdf"
    )
  )
  expect(fake.download.mock.calls.map((call) => call[1])).toContain(
    "piano-recording.musicxml"
  )
})

it("retains a previous recording after an empty new take and can recover from a playback failure", async () => {
  fake.loadTake.mockRejectedValueOnce(new Error("Sound failed"))
  render(<OnlinePiano messages={m} language="en" />)
  fireEvent.click(button(m.nextOctave))
  fireEvent.click(button(m.previousOctave))
  fireEvent.change(screen.getByLabelText(m.sound), {
    target: { value: "electric" },
  })
  fireEvent.click(button(m.sustain))
  expect(button(m.sustain).getAttribute("aria-pressed")).toBe("true")
  start()
  key("a")
  fireEvent.click(button(m.sustain))
  stop()
  start()
  const stopButton = button(m.stopRecording)
  stopButton.focus()
  stop()
  expect(document.activeElement).toBe(stopButton)
  expect(screen.getByText(m.emptyTake)).toBeTruthy()
  expect(button(m.downloadMidi)).toBeTruthy()
  fireEvent.click(button(m.play))
  await screen.findByText(m.soundError)
  fireEvent.click(button(m.play))
  await waitFor(() => expect(fake.play).toHaveBeenCalled())
})

it("uses hardware MIDI velocity and releases held notes on input disconnect", async () => {
  const port = Object.assign(new EventTarget(), {
    name: "Test piano",
    id: "piano",
    state: "connected",
    open: () => Promise.resolve(port),
    close: () => Promise.resolve(port),
  })
  const inputs = new Map([[port.id, port]])
  const access = Object.assign(new EventTarget(), { inputs })
  vi.stubGlobal("navigator", {
    requestMIDIAccess: () => Promise.resolve(access),
  })
  render(<OnlinePiano messages={m} language="en" />)
  fireEvent.click(button(m.connectMidi))
  await screen.findByLabelText(m.midiInput)
  const receive = (...values: number[]) => {
    const event = Object.assign(new Event("midimessage"), {
      data: Uint8Array.from(values),
    })
    act(() => {
      port.dispatchEvent(event)
    })
  }
  receive(0xf8)
  start()
  receive(0xb0, 64, 127)
  receive(0x93, 72, 110)
  expect(button("C5 (K)").getAttribute("data-active")).toBe("true")
  receive(0xb0, 123, 0)
  expect(button("C5 (K)").getAttribute("data-active")).toBe("true")
  receive(0xb3, 123, 0)
  expect(button("C5 (K)").getAttribute("data-active")).toBe("false")
  receive(0x83, 72, 0)
  receive(0x93, 72, 107)
  act(() => {
    port.state = "disconnected"
    access.dispatchEvent(new Event("statechange"))
  })
  await screen.findByText(m.noMidiInputs)
  expect(button("C5 (K)").getAttribute("data-active")).toBe("false")
  stop()
  fireEvent.click(button(m.downloadMidi))
  const [blob] = fake.download.mock.calls[0]!
  const track = parseMidi(new Uint8Array(await blob.arrayBuffer())).tracks[0]!
  expect(
    track
      .filter((event) => event.type === "noteOn")
      .map((event) => event.velocity)
  ).toEqual([110, 107])
  expect(
    track
      .filter((event) => event.type === "controller")
      .map((event) => event.value)
  ).toEqual([127, 0])
})

it("keeps raw MIDI available when a score cannot be generated or shown", async () => {
  fake.score.mockReturnValueOnce({ error: "invalidMidi" })
  fake.renderScore.mockRejectedValueOnce(new Error("Cannot render"))
  const { container } = render(<OnlinePiano messages={m} language="en" />)
  start()
  key("g")
  stop()
  const details = container.querySelector("details")!
  details.open = true
  fireEvent(details, new Event("toggle"))
  await screen.findByText(m.scoreError)
  expect(button(m.downloadMidi)).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.grid), { target: { value: "8" } })
  await screen.findByText(m.previewError)
  expect(button(m.downloadXml)).toBeTruthy()
  expect(screen.queryByRole("button", { name: m.downloadPdf })).toBeNull()
})

it("plays a key activated by its accessible button and ignores text input shortcuts", async () => {
  render(<OnlinePiano messages={m} language="en" />)
  fireEvent.keyDown(screen.getByLabelText(m.tempo), { key: "a", code: "KeyA" })
  fireEvent.keyDown(window, { key: "a", code: "KeyA", ctrlKey: true })
  fireEvent.keyDown(window, { key: "Escape", code: "Escape" })
  fireEvent.click(button("C4 (A)"), { detail: 1 })
  expect(fake.playLive).not.toHaveBeenCalled()
  fireEvent.click(button("C4 (A)"), { detail: 0 })
  expect(button("C4 (A)").getAttribute("data-active")).toBe("true")
  await waitFor(() =>
    expect(button("C4 (A)").getAttribute("data-active")).toBe("false")
  )
  fireEvent.keyDown(window, { key: "a", code: "KeyA" })
  expect(button("C4 (A)").getAttribute("data-active")).toBe("true")
  fireEvent.keyUp(window, { key: "ф", code: "KeyA" })
  expect(button("C4 (A)").getAttribute("data-active")).toBe("false")
})

it("plays through a dragged pointer, cancels when it leaves, and can re-enter", () => {
  const { container } = render(<OnlinePiano messages={m} language="en" />)
  const keyboard = screen.getByRole("group", { name: m.keys })
  const c = button("C4 (A)")
  const e = button("E4 (D)")
  const elements = vi.spyOn(document, "elementFromPoint")
  Object.defineProperty(keyboard, "setPointerCapture", { value: vi.fn() })
  try {
    fireEvent.pointerMove(keyboard, { pointerId: 1 })
    fireEvent.pointerDown(c, { pointerId: 1, button: 2 })
    expect(container.querySelectorAll("[data-active=true]")).toHaveLength(0)
    fireEvent.pointerDown(c, { pointerId: 1, button: 0 })
    expect(c.getAttribute("data-active")).toBe("true")
    elements.mockReturnValue(c)
    fireEvent.pointerMove(keyboard, { pointerId: 1 })
    elements.mockReturnValue(e)
    fireEvent.pointerMove(keyboard, { pointerId: 1 })
    expect(e.getAttribute("data-active")).toBe("true")
    elements.mockReturnValue(document.body)
    fireEvent.pointerMove(keyboard, { pointerId: 1 })
    expect(e.getAttribute("data-active")).toBe("false")
    elements.mockReturnValue(c)
    fireEvent.pointerMove(keyboard, { pointerId: 1 })
    expect(c.getAttribute("data-active")).toBe("true")
    fireEvent.pointerCancel(keyboard, { pointerId: 1 })
    expect(c.getAttribute("data-active")).toBe("false")
  } finally {
    elements.mockRestore()
  }
})
