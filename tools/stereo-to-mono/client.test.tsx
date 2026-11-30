import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import StereoToMonoConverter from "./client"
import { decodeStereoFile } from "./decode"
import messages from "./messages/en.json"
import type { Response } from "./workers/convert"

vi.mock("./decode", () => ({ decodeStereoFile: vi.fn() }))

const workers: TestWorker[] = []
const decode = vi.mocked(decodeStereoFile)
const stereo = {
  numberOfChannels: 2,
  sampleRate: 44_100,
  getChannelData: (channel: number) => new Float32Array([channel]),
} as AudioBuffer

class TestWorker {
  postMessage = vi.fn()
  terminate = vi.fn()
  onmessage?: (event: MessageEvent<Response>) => void
  onerror?: () => void

  constructor() {
    workers.push(this)
  }

  receive(data: Response) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
}

beforeEach(() => {
  workers.length = 0
  decode.mockReset().mockResolvedValue(stereo)
  vi.stubGlobal("Worker", TestWorker)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function setup() {
  const { container } = render(<StereoToMonoConverter messages={messages} />)
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  return (name: string) =>
    fireEvent.change(input, { target: { files: [new File([], name)] } })
}

it("automatically mixes a file and only shows the download for the selected mode", async () => {
  const choose = setup()
  choose("interview.v2.wav")
  expect(screen.getByRole("status").textContent).toBe(messages.reading)
  const worker = workers[0]!
  await screen.findByRole("radio", { name: messages.mix })
  expect(worker.postMessage).toHaveBeenCalledWith(
    {
      mode: "mix",
      channels: {
        left: Float32Array.of(0),
        right: Float32Array.of(1),
        sampleRate: 44_100,
      },
    },
    [expect.any(ArrayBuffer), expect.any(ArrayBuffer)]
  )
  expect(screen.getByRole("status").textContent).toBe(messages.rendering)

  const wav = new ArrayBuffer(44)
  worker.receive({ mode: "mix", wav })
  const download = () => screen.queryByRole("link", { name: messages.download })
  expect(download()?.getAttribute("download")).toBe("interview.v2-mono.wav")
  expect(screen.getByLabelText(messages.preview)).toBeTruthy()
  fireEvent.click(screen.getByRole("radio", { name: messages.right }))
  expect(worker.postMessage).toHaveBeenLastCalledWith({ mode: "right" })
  expect(download()).toBeNull()
  worker.receive({ mode: "mix", wav })
  expect(download()).toBeNull()
  worker.receive({ mode: "right", wav })
  expect(download()).toBeTruthy()
})

it("allows recovery from a failed render, a mono file, and an unreadable file", async () => {
  const choose = setup()
  decode
    .mockRejectedValueOnce(new Error("Unreadable"))
    .mockResolvedValueOnce({ numberOfChannels: 1 } as AudioBuffer)
  choose("bad.mp3")
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.readError
  )

  choose("mono.wav")
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toBe(messages.channelError)
  )
  choose("stereo.wav")
  await screen.findByRole("radio", { name: messages.left })
  const worker = workers.at(-1)!
  worker.receive({ mode: "mix", wav: null })
  expect(screen.getByRole("alert").textContent).toBe(messages.renderError)
  fireEvent.click(screen.getByRole("radio", { name: messages.left }))
  worker.receive({ mode: "left", wav: new ArrayBuffer(44) })
  expect(screen.getByRole("status").textContent).toBe(messages.ready)
})

it("ignores decoding from a replaced file and reports worker failure", async () => {
  let finish!: (audio: AudioBuffer) => void
  decode.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  const choose = setup()
  choose("old.wav")
  await waitFor(() => expect(decode).toHaveBeenCalledOnce())

  choose("new.wav")
  await screen.findByRole("radio", { name: messages.mix })
  const [oldWorker, newWorker] = workers
  expect(oldWorker!.terminate).toHaveBeenCalledOnce()
  await act(async () => finish(stereo))
  expect(oldWorker!.postMessage).not.toHaveBeenCalled()
  act(() => newWorker!.onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(messages.renderError)
})
