import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import Client from "./client"
import { convertChd } from "./engine/convert"
import messages from "./messages/en.json"

vi.mock("./engine/convert", () => ({ convertChd: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const engine = vi.mocked(convertChd)
const bin = new File(["tracks"], "Demo.bin")
const cue = new File(['FILE "Demo.bin" BINARY\n'], "Demo.cue")

beforeEach(() => engine.mockResolvedValue([bin, cue]))
afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

function mount() {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector('input[type="file"]')!
  return (name: string) => {
    const file = new File(["chd"], name)
    fireEvent.change(input, { target: { files: [file] } })
    return file
  }
}

function convert() {
  fireEvent.click(screen.getByRole("button", { name: messages.convert }))
}

test("converts on request and offers individual BIN and CUE downloads", async () => {
  const choose = mount()
  const file = choose("Demo.CHD")
  expect(engine).not.toHaveBeenCalled()
  convert()
  await screen.findByRole("heading", { name: messages.ready })
  expect(engine).toHaveBeenCalledWith(file, expect.any(AbortSignal))
  expect(screen.getByRole("status").textContent).toBe(messages.ready)
  choose("other.wav")
  expect(screen.getByRole("alert").textContent).toBe(messages.wrongExtension)
  expect(screen.getByText("Demo.CHD")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: "Download Demo.bin" }))
  fireEvent.click(screen.getByRole("button", { name: "Download Demo.cue" }))
  expect(downloadBlob).toHaveBeenNthCalledWith(1, bin, "Demo.bin")
  expect(downloadBlob).toHaveBeenNthCalledWith(2, cue, "Demo.cue")
})

test("keeps the selected file available after failure and supports retry", async () => {
  const choose = mount()
  choose("another.wav")
  expect(screen.getByRole("alert").textContent).toBe(messages.wrongExtension)
  expect(screen.queryByRole("button", { name: messages.convert })).toBeNull()

  const file = choose("Demo.chd")
  engine.mockRejectedValueOnce(new Error("bad file"))
  convert()
  await screen.findByText(messages.conversionError)
  expect(screen.getByText("Demo.chd")).toBeTruthy()
  convert()
  await screen.findByRole("heading", { name: messages.ready })
  expect(engine).toHaveBeenLastCalledWith(file, expect.any(AbortSignal))
})

test("ignores results from cancelled and replaced inputs", async () => {
  const choose = mount()
  let finish: (value: [File, File]) => void = () => {}
  const hold = () =>
    new Promise<[File, File]>((resolve) => {
      finish = resolve
    })
  engine.mockImplementationOnce(hold).mockImplementationOnce(hold)
  choose("Demo.chd")
  convert()
  await waitFor(() => expect(engine).toHaveBeenCalledTimes(1))
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(engine.mock.calls[0]![1].aborted).toBe(true)
  await act(async () => finish([bin, cue]))
  expect(screen.queryByRole("heading", { name: messages.ready })).toBeNull()
  convert()
  await waitFor(() => expect(engine).toHaveBeenCalledTimes(2))
  choose("other.wav")
  expect(engine.mock.calls[1]![1].aborted).toBe(false)
  choose("new.chd")
  expect(engine.mock.calls[1]![1].aborted).toBe(true)
  await act(async () => finish([bin, cue]))
  expect(screen.queryByRole("heading", { name: messages.ready })).toBeNull()
  expect(screen.getByText("new.chd")).toBeTruthy()
})
