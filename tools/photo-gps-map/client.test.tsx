// @vitest-environment jsdom

import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parse } from "exifr"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"

vi.mock("exifr", () => ({ parse: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("@workspace/ui/components/tool/offline-map", () => ({
  OfflineMap: ({ onSelect }: { onSelect: (index: number) => void }) => (
    <button type="button" onClick={() => onSelect(1)}>
      Second map marker
    </button>
  ),
}))

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

it("lets users inspect a photo from the list or map and download the example", () => {
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const photo = screen.getByRole("button", { name: "Praça do Comércio.jpg" })
  fireEvent.click(photo)
  expect(photo.getAttribute("aria-pressed")).toBe("true")
  expect(screen.getByText("-9.1365°")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: "Second map marker" }))
  expect(photo.getAttribute("aria-pressed")).toBe("false")
  expect(screen.getByText("38.7139°")).toBeTruthy()
  expect(
    screen.getByRole("heading", { name: "Castelo de São Jorge.jpg" })
  ).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.any(Blob),
    "photo-locations.geojson"
  )
})

it("uses a multi-file picker and gives clear feedback when nothing can be mapped", async () => {
  vi.mocked(parse)
    .mockResolvedValueOnce(undefined)
    .mockRejectedValueOnce(new Error())
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector<HTMLInputElement>("input[type=file]")!
  expect(input.multiple).toBe(true)
  fireEvent.change(input, {
    target: { files: [new File([], "plain.jpg"), new File([], "broken.jpg")] },
  })
  expect(await screen.findByText(messages.nothing)).toBeTruthy()
  expect(screen.getByText(messages.noGps).nextElementSibling?.textContent).toBe(
    "1"
  )
  expect(
    screen.getByText(messages.unreadable).nextElementSibling?.textContent
  ).toBe("1")
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
})

it("keeps a completed read from the previous selection out of the current batch", async () => {
  const location = {
    latitude: 42,
    longitude: 9,
    GPSLatitudeRef: "N",
    GPSLongitudeRef: "E",
  }
  let finishPrevious!: (data: typeof location) => void
  vi.mocked(parse)
    .mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finishPrevious = resolve
        })
    )
    .mockResolvedValueOnce(location)
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector<HTMLInputElement>("input[type=file]")!
  fireEvent.change(input, { target: { files: [new File([], "previous.jpg")] } })
  await waitFor(() => expect(parse).toHaveBeenCalledTimes(1))
  fireEvent.change(input, { target: { files: [new File([], "current.jpg")] } })
  expect(
    await screen.findByRole("button", { name: "current.jpg" })
  ).toBeTruthy()
  await act(async () => finishPrevious(location))
  expect(screen.queryByRole("button", { name: "previous.jpg" })).toBeNull()
  expect(screen.getByRole("button", { name: "current.jpg" })).toBeTruthy()
})
