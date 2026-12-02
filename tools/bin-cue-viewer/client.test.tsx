import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { DiscError, MissingCueFiles, openCueImage } from "@workspace/disc-image"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import arabic from "./messages/ar.json"
import messages from "./messages/en.json"

import type { DiscVolume } from "@workspace/disc-image"

vi.mock("@workspace/disc-image", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@workspace/disc-image")>()),
  openCueImage: vi.fn(),
}))

const open = vi.mocked(openCueImage)
const volume: DiscVolume = {
  label: "Sample disc",
  root: { kind: "folder", name: "", list: async () => [] },
}

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

function select(...files: File[]) {
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files },
  })
}

test("formats missing names in Arabic and keeps files as companions arrive in stages", async () => {
  const cue = new File(["descriptor"], "Sample.CUE")
  const first = new File(["first"], "Caf\u00e9.bin")
  const replacement = new File(["replacement"], "Cafe\u0301.BIN")
  const second = new File(["second"], "ملفات.bin")
  open
    .mockRejectedValueOnce(new MissingCueFiles([first.name, second.name]))
    .mockRejectedValueOnce(new MissingCueFiles([second.name]))
    .mockResolvedValueOnce(volume)
  render(<Client messages={arabic} lang="ar" />)
  select(cue)

  const hint = await screen.findByRole("alert")
  expect(hint.textContent).toContain(arabic.missingBin)
  expect(hint.textContent).toContain(`\u2068${first.name}\u2069`)
  expect(hint.textContent).toContain(`و\u2068${second.name}\u2069`)
  fireEvent.drop(screen.getByRole("button", { name: arabic.addFiles }), {
    dataTransfer: { files: [first] },
  })

  const remaining = await screen.findByRole("alert")
  expect(remaining.textContent).toBe(
    `${arabic.missingBin} \u2068${second.name}\u2069`
  )
  select(replacement, second)
  expect(await screen.findByText("Sample disc")).toBeTruthy()
  expect(open.mock.calls).toEqual([
    [[], cue],
    [[first], cue],
    [[replacement, second], cue],
  ])
  expect(screen.queryByRole("alert")).toBeNull()
})

test("replaces a pending companion set when the user selects a different CUE", async () => {
  const cue = new File(["descriptor"], "First.cue")
  const first = new File(["image"], "First.bin")
  const next = new File(["descriptor"], "Second.cue")
  open
    .mockRejectedValueOnce(new MissingCueFiles(["Missing.bin"]))
    .mockRejectedValueOnce(new MissingCueFiles(["Second.bin"]))
  render(<Client messages={messages} lang="en" />)
  select(first, cue)

  await screen.findByRole("button", { name: messages.addFiles })
  select(next)
  expect((await screen.findByRole("alert")).textContent).toContain("Second.bin")
  expect(open.mock.calls).toEqual([
    [[first], cue],
    [[], next],
  ])
})

test.each(["CUE", "BIN", "complete set"] as const)(
  "allows an unreadable standalone BIN to be retried with a %s",
  async (incoming) => {
    const initial = new File(["image"], "First.bin")
    const next = new File(["image"], "Second.bin")
    const cue = new File(["descriptor"], "Sample.cue")
    open
      .mockRejectedValueOnce(new DiscError("unsupportedFilesystem"))
      .mockResolvedValueOnce(volume)
    render(<Client messages={messages} lang="en" />)
    select(initial)
    expect((await screen.findByRole("alert")).textContent).toBe(
      messages.invalidImage
    )
    expect(screen.getByRole("button", { name: messages.addFiles })).toBeTruthy()
    if (incoming === "CUE") select(cue)
    else if (incoming === "BIN") select(next)
    else select(next, cue)

    expect(await screen.findByText("Sample disc")).toBeTruthy()
    expect(open).toHaveBeenNthCalledWith(
      2,
      [incoming === "CUE" ? initial : next],
      incoming === "BIN" ? undefined : cue
    )
  }
)

test.each([".bin", ".cue"])(
  "shows an ambiguity error for two %s files without a complete disc set",
  async (extension) => {
    render(<Client messages={messages} lang="en" />)
    select(
      new File(["first"], "First" + extension),
      new File(["second"], "Second" + extension)
    )
    expect((await screen.findByRole("alert")).textContent).toBe(
      messages.ambiguousInput
    )
    expect(open).not.toHaveBeenCalled()
  }
)

test.each([
  [new DiscError("unsupportedFilesystem"), messages.unsupportedFilesystem],
  [new DiscError("invalidImage"), messages.invalidImage],
  [new Error("read failed"), messages.operationFailed],
])("describes an unsuccessful CUE read", async (error, explanation) => {
  open.mockRejectedValue(error)
  render(<Client messages={messages} lang="en" />)
  select(new File(["descriptor"], "Sample.cue"))

  expect((await screen.findByRole("alert")).textContent).toBe(explanation)
  expect(
    screen.getByRole("button", { name: messages.replaceFiles })
  ).toBeTruthy()
})
