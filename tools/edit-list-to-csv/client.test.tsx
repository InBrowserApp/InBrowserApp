import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import EditListToCsv from "./client"
import messages from "./messages/en.json"
import { exampleEdl } from "./example"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

function setup() {
  const { container } = render(
    <EditListToCsv messages={messages} language="en" />
  )
  const picker = container.querySelector('input[type="file"]')!
  return (file: File) => fireEvent.change(picker, { target: { files: [file] } })
}

const selectRate = (value: string) =>
  fireEvent.change(screen.getByLabelText(messages.frameRate), {
    target: { value },
  })
const upload = (data: string, name: string) => new File([data], name)
const download = () =>
  fireEvent.click(screen.getByRole("button", { name: messages.download }))

it("exports the example and requires a fresh frame rate for a new EDL", async () => {
  const open = setup()
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  expect(screen.getByText("Clips ready to export: 3")).toBeTruthy()
  download()
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("studio-interview-clips.csv")
  expect(await blob.text()).toContain("A001_C014.mov")

  open(upload(exampleEdl, "take-two.edl"))
  await screen.findByLabelText(messages.frameRate)
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
  selectRate("25")
  expect(screen.getByText("Clips ready to export: 3")).toBeTruthy()
  selectRate("")
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
})

it("requires a compatible rate to read drop-frame timecodes", async () => {
  const open = setup()
  open(
    upload(
      "FCM: DROP FRAME\n001 AX V C 00:00:00:00 00:00:02:00 01:00:00:00 01:00:02:00",
      "df.edl"
    )
  )
  await screen.findByLabelText(messages.frameRate)
  selectRate("24")
  expect(screen.getByText(messages.invalidRate)).toBeTruthy()
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
  selectRate("29.97-ndf")
  expect(screen.queryByText(messages.invalidRate)).toBeNull()
  expect(screen.getByText("Clips ready to export: 1")).toBeTruthy()
})

it("reports partial FCPXML and lets the user replace an invalid file", async () => {
  const open = setup()
  open(upload("<xmeml/>", "wrong.xml"))
  expect(await screen.findByText(messages.invalidFile)).toBeTruthy()
  open(
    upload(
      '<fcpxml><resources><asset id="a" name="Cutaway" duration="1s"/></resources><project name="Edit"><sequence><spine><asset-clip ref="a"/><ref-clip name="Compound"/></spine></sequence></project></fcpxml>',
      "edit.fcpxml"
    )
  )
  expect(await screen.findByText("Cutaway")).toBeTruthy()
  expect(screen.getByText("Compound")).toBeTruthy()
  expect(screen.queryByLabelText(messages.frameRate)).toBeNull()
  download()
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "edit-clips.csv")
  open(upload("not an edit list", "wrong.edl"))
  expect(await screen.findByText(messages.invalidFile)).toBeTruthy()
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
})

it("keeps the latest file when an older read finishes out of order", async () => {
  const open = setup()
  let done!: (bytes: ArrayBuffer) => void
  const slow = upload("", "earlier.edl")
  vi.spyOn(slow, "arrayBuffer").mockReturnValue(
    new Promise((resolve) => {
      done = resolve
    })
  )
  open(slow)
  expect(screen.getByText(messages.reading)).toBeTruthy()
  open(upload(exampleEdl, "latest.edl"))
  await screen.findByLabelText(messages.frameRate)
  await act(async () => done(new TextEncoder().encode("bad data").buffer))
  selectRate("24")
  await waitFor(() =>
    expect(screen.getByText("Clips ready to export: 3")).toBeTruthy()
  )
  expect(screen.queryByText(messages.invalidFile)).toBeNull()
})

it("shows truncated previews and row-level errors while exporting all valid rows", async () => {
  const open = setup()
  const edl = Array.from({ length: 75 }, (_, i) => {
    const id = String(i + 1).padStart(3, "0")
    return i < 62
      ? id + " AX V C 00:00:00:00 00:00:01:00 01:00:00:00 01:00:01:00"
      : id + " incomplete"
  }).join("\n")
  const bytes = new Uint8Array(edl.length * 2 + 2)
  bytes.set([0xff, 0xfe])
  for (let i = 0; i < edl.length; i++) bytes[i * 2 + 2] = edl.charCodeAt(i)
  open(new File([bytes], "timeline"))
  await screen.findByLabelText(messages.frameRate)
  selectRate("24")
  expect(screen.getByText("Additional skipped entries: 1")).toBeTruthy()
  expect(
    screen.getByText(
      "Preview shows the first 60 clips. The CSV includes all listed clips."
    )
  ).toBeTruthy()
  expect(screen.getByText("File line 63")).toBeTruthy()
  download()
  const [csv] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(await csv.text()).toContain(",062,")
})

it("decodes big-endian FCPXML and distinguishes an empty edit list", async () => {
  const open = setup()
  const xml = "<fcpxml/>"
  const bytes = new Uint8Array(xml.length * 2 + 2)
  bytes.set([0xfe, 0xff])
  for (let i = 0; i < xml.length; i++) bytes[i * 2 + 3] = xml.charCodeAt(i)
  open(new File([bytes], "empty.fcpxml"))
  expect(await screen.findByText(messages.noClips)).toBeTruthy()
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
})
