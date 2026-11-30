import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import Mp3TagEditor from "./client"
import { readCoverImage } from "./cover"
import messages from "./messages/en.json"
import { readMp3 } from "./mp3"

vi.mock("./mp3", () => ({ readMp3: vi.fn() }))
vi.mock("./cover", () => ({ readCoverImage: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const decode = vi.mocked(readMp3)
const save = vi.fn()
const media = new Blob(["mp3"], { type: "audio/mpeg" })
const cover = new Blob(["cover"], { type: "image/png" })
const data = {
  fields: {
    title: "Old title",
    artist: "Old artist",
    album: "",
    albumArtist: "",
    track: "1/10",
    year: "",
    genre: "",
  },
  cover: null,
  save,
}

beforeEach(() => {
  vi.resetAllMocks()
  decode.mockResolvedValue(data)
  save.mockResolvedValue(media)
  vi.mocked(readCoverImage).mockResolvedValue(cover)
})
afterEach(cleanup)

function setup() {
  const { container } = render(<Mp3TagEditor messages={messages} />)
  const upload = (index: number, name: string) =>
    fireEvent.change(container.querySelectorAll('input[type="file"]')[index]!, {
      target: { files: [new File([], name)] },
    })
  return { upload }
}

it("edits track fields, previews a cover, and saves or removes the artwork", async () => {
  const { upload } = setup()
  upload(0, "song.v2.mp3")
  expect(screen.getByRole("status").textContent).toBe(messages.reading)
  const title = await screen.findByRole<HTMLInputElement>("textbox", {
    name: messages.title,
  })
  expect(title.value).toBe("Old title")
  fireEvent.change(title, { target: { value: "New title" } })

  upload(1, "front.png")
  expect(
    (await screen.findByRole("img", { name: messages.cover })).getAttribute(
      "src"
    )
  ).toMatch(/^blob:/)
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(media, "song.v2-edited.mp3")
  )
  expect(save).toHaveBeenLastCalledWith(
    { ...data.fields, title: "New title" },
    cover
  )

  fireEvent.click(screen.getByRole("button", { name: messages.removeCover }))
  expect(screen.queryByRole("img", { name: messages.cover })).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  await waitFor(() =>
    expect(save).toHaveBeenLastCalledWith(
      { ...data.fields, title: "New title" },
      null
    )
  )
})

it("preserves edits after a bad file or cover and lets the user retry a failed save", async () => {
  const { upload } = setup()
  upload(0, "good.mp3")
  const title = await screen.findByRole<HTMLInputElement>("textbox", {
    name: messages.title,
  })
  fireEvent.change(title, { target: { value: "Keep this title" } })
  decode.mockRejectedValueOnce(new Error("Bad MP3"))
  upload(0, "bad.mp3")
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.readError
  )
  expect(title.value).toBe("Keep this title")

  vi.mocked(readCoverImage).mockRejectedValueOnce(new Error("Bad image"))
  upload(1, "bad.png")
  expect(
    (await screen.findAllByRole("alert")).map((element) => element.textContent)
  ).toContain(messages.readError)
  await waitFor(() =>
    expect(screen.getByText(messages.coverError)).toBeTruthy()
  )
  upload(1, "good.png")
  await screen.findByRole("img", { name: messages.cover })

  save.mockRejectedValueOnce(new Error("Can’t save"))
  const download = screen.getByRole("button", { name: messages.download })
  fireEvent.click(download)
  await waitFor(() => expect(screen.getByText(messages.saveError)).toBeTruthy())
  fireEvent.click(download)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledOnce())
})

it("ignores a replaced file whose tags finish reading later", async () => {
  let finish!: (value: typeof data) => void
  decode.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  const { upload } = setup()
  upload(0, "old.mp3")
  await waitFor(() => expect(decode).toHaveBeenCalledOnce())
  upload(0, "new.mp3")
  await screen.findByText("new.mp3")
  await act(async () => finish(data))
  expect(screen.queryByText("old.mp3")).toBeNull()
})

it("waits for the selected cover to finish decoding before saving", async () => {
  let finish!: (value: Blob) => void
  vi.mocked(readCoverImage).mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  const { upload } = setup()
  upload(0, "song.mp3")
  const download = await screen.findByRole<HTMLButtonElement>("button", {
    name: messages.download,
  })
  upload(1, "cover.png")
  expect(download.disabled).toBe(true)
  fireEvent.click(download)
  expect(save).not.toHaveBeenCalled()
  await act(async () => finish(cover))
  expect(download.disabled).toBe(false)
  fireEvent.click(download)
  await waitFor(() => expect(save).toHaveBeenCalledWith(data.fields, cover))
})
