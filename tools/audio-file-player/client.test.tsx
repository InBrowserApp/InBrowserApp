import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import Client from "./client"
import { preparePlayback } from "./compatibility"
import messages from "./messages/en.json"

vi.mock("./compatibility", () => ({ preparePlayback: vi.fn() }))

const prepare = vi.mocked(preparePlayback)
const track = (name: string, type = "audio/mpeg") =>
  new File(["audio"], name, { type })

function add(...files: File[]) {
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files },
  })
}

function audio() {
  return document.querySelector("audio")!
}

function unsupported() {
  Object.defineProperty(audio(), "error", {
    configurable: true,
    value: { code: 4 },
  })
  fireEvent.error(audio())
}

beforeEach(() => {
  let id = 0
  vi.spyOn(URL, "createObjectURL").mockImplementation(
    () => `blob:audio-${++id}`
  )
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {})
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined)
  prepare.mockReset()
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("preloads a native file, appends files, and advances the queue", () => {
  render(<Client messages={messages} />)
  add(track("First.mp3"))
  expect(audio().getAttribute("src")).toBe("blob:audio-1")
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: "First.mp3" })
  )
  expect(prepare).not.toHaveBeenCalled()
  expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled()
  add(track("Second.flac", "audio/flac"), track("Third.wav", "audio/wav"))
  expect(audio().getAttribute("src")).toBe("blob:audio-1")

  fireEvent.ended(audio())
  expect(
    screen
      .getByRole("button", { name: "Second.flac" })
      .getAttribute("aria-current")
  ).toBe("true")
  fireEvent.click(screen.getByRole("button", { name: messages.next }))
  expect(
    screen
      .getByRole("button", { name: "Third.wav" })
      .getAttribute("aria-current")
  ).toBe("true")
  fireEvent.click(screen.getByRole("button", { name: messages.previous }))
  expect(audio().getAttribute("aria-label")).toBe("Second.flac")
  expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(3)
})

test("prepares a compatibility copy for the selected file and starts playback after an explicit click", async () => {
  const old = track("Old clip.wma", "audio/x-ms-wma")
  prepare.mockResolvedValue(new Blob(["prepared"], { type: "audio/mpeg" }))
  render(<Client messages={messages} />)
  add(old)

  fireEvent.click(screen.getByRole("button", { name: old.name }))
  unsupported()
  expect(screen.getByRole("status").textContent).toBe(messages.preparing)
  await waitFor(() => expect(audio().getAttribute("src")).toBe("blob:audio-2"))

  expect(prepare).toHaveBeenCalledWith(old, expect.any(AbortSignal))
  expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:audio-1")
  expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2)
  expect(screen.queryByRole("status")).toBeNull()
  expect(screen.queryByRole("alert")).toBeNull()
})

test("aborts preparation when switching files and keeps a late result out of playback", async () => {
  let complete!: (blob: Blob) => void
  prepare.mockImplementation(
    () =>
      new Promise((resolve) => {
        complete = resolve
      })
  )
  render(<Client messages={messages} />)
  add(track("First.wma"), track("Second.wav"))
  unsupported()
  await waitFor(() => expect(prepare).toHaveBeenCalledOnce())

  fireEvent.click(screen.getByRole("button", { name: "Second.wav" }))
  expect(prepare.mock.calls[0]![1].aborted).toBe(true)
  complete(new Blob(["old"]))
  await Promise.resolve()
  expect(audio().getAttribute("src")).toBe("blob:audio-2")
  expect(screen.queryByRole("status")).toBeNull()
})

test("keeps the rest of the queue after an unsupported file and can clear it", async () => {
  prepare.mockRejectedValue(new Error("unknown audio format"))
  render(<Client messages={messages} />)
  add(track("Broken.wma"), track("Next.mp3"))
  unsupported()
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.playbackFailed
  )

  fireEvent.click(screen.getByRole("button", { name: /Remove .*Broken\.wma/ }))
  expect(
    screen
      .getByRole("button", { name: "Next.mp3" })
      .getAttribute("aria-current")
  ).toBe("true")
  fireEvent.click(screen.getByRole("button", { name: messages.clearQueue }))
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: messages.chooseFiles })
  )
  expect(audio().getAttribute("src")).toBeNull()
  expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:audio-2")
})
