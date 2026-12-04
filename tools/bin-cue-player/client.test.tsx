import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"

const raw = () => new Uint8Array(2352 * 75)
const bin = (name: string) => new File([raw()], name)
const cue = new File(
  [
    'FILE "first.bin" BINARY\nTRACK 01 AUDIO\nTITLE "One"\nINDEX 01 00:00:00\nFILE "second.bin" BINARY\nTRACK 02 AUDIO\nTITLE "Two"\nINDEX 01 00:00:00',
  ],
  "disc.cue"
)

function select(...files: File[]) {
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files },
  })
}

beforeEach(() => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:track")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {})
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("retains BIN files picked in separate steps before the CUE sheet", async () => {
  render(<Client messages={messages} lang="en" />)
  select(bin("first.bin"))
  expect(screen.getByRole("status").textContent).toBe(messages.missingCue)
  select(bin("second.bin"))
  select(cue)
  expect(await screen.findByRole("button", { name: /One/ })).toBeTruthy()
  expect(screen.getByRole("button", { name: /Two/ })).toBeTruthy()
})

test("recovers a missing companion and keeps the disc when an unrelated file is picked", async () => {
  render(<Client messages={messages} lang="en" />)
  select(cue, bin("first.bin"))
  expect((await screen.findByRole("status")).textContent).toContain(
    "second.bin"
  )
  select(bin("second.bin"))
  const second = await screen.findByRole("button", { name: /Two/ })
  fireEvent.click(second)
  expect(second.getAttribute("aria-current")).toBe("true")
  expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1)
  select(new File([""], "unrelated.iso"))
  expect(screen.getByRole("alert").textContent).toBe(messages.unsupportedFile)
  expect(screen.getByRole("button", { name: /Two/ })).toBe(second)
})

test("starts the next track when the current one ends and resets for another disc", async () => {
  render(<Client messages={messages} lang="en" />)
  select(cue, bin("first.bin"), bin("second.bin"))
  const second = await screen.findByRole("button", { name: /Two/ })
  fireEvent.ended(document.querySelector("audio")!)
  expect(second.getAttribute("aria-current")).toBe("true")
  expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1)
  select(
    new File(
      ['FILE "third.bin" BINARY\nTRACK 03 AUDIO\nINDEX 01 00:00:00'],
      "next.cue"
    ),
    bin("third.bin")
  )
  expect(
    (await screen.findByRole("button", { name: /Track 03/ })).getAttribute(
      "aria-current"
    )
  ).toBe("true")
  expect(screen.queryByRole("button", { name: /Two/ })).toBeNull()
})
