import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import en from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(private callback: ResizeObserverCallback) {}
      observe() {
        this.callback(
          [{ contentRect: { width: 382 } } as ResizeObserverEntry],
          this
        )
      }
      unobserve() {}
      disconnect() {}
    }
  )
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

const stepped = [
  "Title: Shared simulation",
  "Plotname: AC Analysis",
  "Flags: complex forward stepped",
  "No. Variables: 2",
  "No. Points: 4",
  "Variables:",
  "0 frequency frequency",
  "1 V(out) voltage",
  "Values:",
  "0 100,0 3,4",
  "1 1000,0 2,4",
  "2 50,0 4,3",
  "3 500,0 0,1",
].join("\n")

it("opens the RC example, switches traces and downloads the original samples", async () => {
  render(<Client messages={en} lang="en" />)
  click(en.example)
  const plot = screen.getByRole("img", { name: "Waveform of V(out)" })
  expect(plot.getAttribute("viewBox")).toContain(" 382 ")
  expect(plot.textContent).toContain("Time (ms)")
  fireEvent.change(screen.getByLabelText(en.signal), { target: { value: "1" } })
  expect(screen.getByRole("img", { name: "Waveform of V(in)" })).toBeTruthy()
  click(en.download)
  const [csv, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("rc-step-V-in.csv")
  expect((await csv.text()).split("\r\n")).toHaveLength(163)
  expect(await csv.text()).toContain('"time","V(in)"\r\n0,1')
  click(en.clear)
  expect(screen.queryByRole("img", { name: "Waveform of V(in)" })).toBeNull()
})

it("opens AC data, switches run, phase and frequency scales and preserves complex data in CSV", async () => {
  const { container } = render(<Client messages={en} lang="en" />)
  const fileInput = container.querySelector("input[type=file]")!
  fireEvent.change(fileInput, {
    target: { files: [new File([stepped], "sweep.raw")] },
  })
  expect(await screen.findByText("sweep.raw")).toBeTruthy()
  expect(screen.getByLabelText(en.logFrequency)).toBeTruthy()
  fireEvent.change(screen.getByLabelText(en.run), { target: { value: "1" } })
  click(en.phase)
  expect(
    screen.getByRole("button", { name: en.phase }).getAttribute("aria-pressed")
  ).toBe("true")
  expect(
    screen.getByRole("img", { name: "Waveform of V(out)" }).textContent
  ).toContain("(°)")
  fireEvent.click(screen.getByLabelText(en.logFrequency))
  click(en.download)
  const [csv, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("sweep-V-out-run-2.csv")
  expect(await csv.text()).toBe(
    '"frequency","V(out) (real)","V(out) (imaginary)"\r\n50,4,3\r\n500,0,1\r\n'
  )
})

it("preserves a result after read failure and recovers from an invalid input", async () => {
  const { container } = render(<Client messages={en} lang="en" />)
  const fileInput = container.querySelector("input[type=file]")!
  click(en.example)
  const file = new File([], "broken.raw")
  let fail!: (reason: Error) => void
  vi.spyOn(file, "arrayBuffer").mockReturnValue(
    new Promise((_, reject) => {
      fail = reject
    })
  )
  fireEvent.change(fileInput, { target: { files: [file] } })
  expect(
    (screen.getByRole("button", { name: en.download }) as HTMLButtonElement)
      .disabled
  ).toBe(true)
  fail(new Error("read failed"))
  expect(await screen.findByText(en.readError)).toBeTruthy()
  expect(screen.getByRole("img", { name: "Waveform of V(out)" })).toBeTruthy()
  fireEvent.change(fileInput, {
    target: { files: [new File(["not a raw file"], "invalid.raw")] },
  })
  expect(await screen.findByText(en.invalid)).toBeTruthy()
  expect(screen.queryByRole("button", { name: en.download })).toBeNull()
})

it("ignores an asynchronous file read after the user clears it", async () => {
  const { container } = render(<Client messages={en} lang="en" />)
  const file = new File([], "pending.raw")
  let resolveFile!: (buffer: ArrayBuffer) => void
  vi.spyOn(file, "arrayBuffer").mockReturnValue(
    new Promise((resolve) => {
      resolveFile = resolve
    })
  )
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [file] },
  })
  click(en.clear)
  resolveFile(new TextEncoder().encode(stepped).buffer)
  await waitFor(() => expect(screen.queryByText(en.loading)).toBeNull())
  expect(screen.queryByText("pending.raw")).toBeNull()
})
