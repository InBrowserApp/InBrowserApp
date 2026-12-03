import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import en from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

function type(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}

const valid = ":01000000AA55\n:00000001FF"

it("inspects an example, edits the range and downloads the exact selected bytes", async () => {
  render(<Client messages={en} lang="en" />)
  click(en.example)
  expect(screen.getByText("Intel HEX")).toBeTruthy()
  expect(screen.getByText(en.gap)).toBeTruthy()
  expect(screen.getByText(en.checksPassed)).toBeTruthy()

  type(en.end, "bad input")
  expect(screen.getByText(en.invalidRange)).toBeTruthy()
  expect(
    (screen.getByRole("button", { name: en.download }) as HTMLButtonElement)
      .disabled
  ).toBe(true)

  type(en.start, "8000007")
  type(en.end, "8000010")
  type(en.fill, "5A")
  click(en.download)

  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("firmware.bin")
  expect([...new Uint8Array(await blob.arrayBuffer())]).toEqual([
    128,
    ...Array(8).fill(0x5a),
    1,
  ])

  click(en.clear)
  expect(screen.queryByRole("button", { name: en.download })).toBeNull()
})

it("keeps pasted records editable after a checksum error and accepts a correction", () => {
  render(<Client messages={en} lang="en" />)
  click(en.paste)
  expect(
    (screen.getByRole("button", { name: en.inspect }) as HTMLButtonElement)
      .disabled
  ).toBe(true)

  type(en.records, ":01000000AA56\n:01000100BB43\n:00000001FF")
  click(en.inspect)
  expect(screen.getByText(en.checksum)).toBeTruthy()
  expect(screen.getByText(en.blocked)).toBeTruthy()

  type(en.records, valid)
  click(en.inspect)
  expect(screen.getByText(en.checksPassed)).toBeTruthy()
  expect(screen.queryByText(en.checksum)).toBeNull()
})

it("requires inspection of edited records before downloading", async () => {
  render(<Client messages={en} lang="en" />)
  click(en.paste)
  type(en.records, valid)
  click(en.inspect)

  const download = () =>
    screen.getByRole<HTMLButtonElement>("button", { name: en.download })
  expect(download().disabled).toBe(false)

  type(en.records, ":01000000BB44\n:00000001FF")
  expect(download().disabled).toBe(true)
  click(en.paste)
  expect(download().disabled).toBe(true)
  click(en.paste)
  click(en.inspect)
  click(en.download)

  const [blob] = vi.mocked(downloadBlob).mock.calls[0]!
  expect([...new Uint8Array(await blob.arrayBuffer())]).toEqual([0xbb])
})

it("opens files, keeps the previous result on read failure and uses the source filename", async () => {
  const { container } = render(<Client messages={en} lang="en" />)
  const picker = container.querySelector("input[type=file]")!

  const file = new File([valid], "board.hex")
  fireEvent.change(picker, { target: { files: [file] } })
  expect(await screen.findByText("board.hex")).toBeTruthy()
  click(en.download)
  expect(vi.mocked(downloadBlob).mock.calls[0]?.[1]).toBe("board.bin")

  const broken = new File([], "broken.hex")
  let rejectRead!: (error: Error) => void
  vi.spyOn(broken, "text").mockReturnValueOnce(
    new Promise((_, reject) => {
      rejectRead = reject
    })
  )
  fireEvent.change(picker, { target: { files: [broken] } })
  const download = screen.getByRole<HTMLButtonElement>("button", {
    name: en.download,
  })
  expect(download.disabled).toBe(true)
  rejectRead(new Error("offline"))
  expect(await screen.findByText(en.readError)).toBeTruthy()
  expect(screen.getByText("board.hex")).toBeTruthy()
  expect(download.disabled).toBe(false)
})

it("reports no firmware data for a blank file", async () => {
  const { container } = render(<Client messages={en} lang="en" />)
  const file = new File([" \n \t"], "blank.hex")
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [file] },
  })
  expect(await screen.findByText(en.noData)).toBeTruthy()
  expect(screen.queryByText(en.checksPassed)).toBeNull()
})

it("ignores a stale asynchronous file read if a newer input wins", async () => {
  const { container } = render(<Client messages={en} lang="en" />)
  const file = new File([], "old.hex")
  let finish!: (text: string) => void
  vi.spyOn(file, "text").mockReturnValue(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [file] },
  })
  expect(screen.getByText(en.opening)).toBeTruthy()
  click(en.example)
  finish(valid)
  await waitFor(() => expect(screen.queryByText(en.opening)).toBeNull())
  expect(screen.queryByText("old.hex")).toBeNull()
  expect(screen.getByText(en.gap)).toBeTruthy()
})

it("renders empty or long address maps without losing later ranges", () => {
  render(<Client messages={en} lang="en" />)
  click(en.paste)
  type(en.records, "error")
  click(en.inspect)
  expect(screen.getByText(en.noData)).toBeTruthy()

  const records = Array.from({ length: 21 }, (_, i) => {
    const address = i * 2
    const hex = (value: number) => value.toString(16).padStart(2, "0")
    return `:0100${hex(address)}007E${hex(-(0x7f + address) & 255)}`
  })
  type(en.records, records.join("\n"))
  click(en.inspect)
  expect(screen.getByText(en.missingEnd)).toBeTruthy()
  expect(screen.getAllByRole("row")).toHaveLength(11)
  click(en.showAll)
  expect(screen.getAllByRole("row")).toHaveLength(42)
  click(en.showLess)
  expect(screen.getAllByRole("row")).toHaveLength(11)
})
