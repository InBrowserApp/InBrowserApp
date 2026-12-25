import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { openPhoto, save } from "./photo"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

vi.mock("./photo", () => ({ openPhoto: vi.fn(), save: vi.fn(), draw: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
function setup() {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage: vi.fn(),
  } as unknown as CanvasRenderingContext2D)
  const view = render(<Client messages={m} />)
  const input = view.container.querySelector("input[type=file]")!
  return (...files: File[]) => fireEvent.change(input, { target: { files } })
}
const a = new File(["x"], "a.jpg")
const b = new File(["x"], "b.jpg")
test("checks missing batch dates and restores each original after applying a shared clock", async () => {
  const pick = setup()
  vi.mocked(openPhoto).mockImplementation(async (file) => {
    const original =
      file === a
        ? { date: "2024-06-15", time: "18:30" }
        : { date: "", time: "" }
    return {
      file,
      clock: original,
      original,
      preview: document.createElement("canvas"),
      jpeg: true,
    }
  })
  pick(a, b)
  const date = await screen.findByLabelText<HTMLInputElement>(m.date)
  expect(date.value).toBe("2024-06-15")
  fireEvent.click(screen.getByText(m.next))
  expect(screen.getByText(m.missing)).toBeTruthy()
  fireEvent.change(date, { target: { value: "2020-01-02" } })
  fireEvent.click(screen.getByLabelText(m.showTime))
  expect(screen.getByText(m.needed)).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.time), {
    target: { value: "09:30" },
  })
  fireEvent.click(screen.getByText(m.apply))
  fireEvent.change(screen.getByLabelText(m.photo), { target: { value: "0" } })
  expect(date.value).toBe("2020-01-02")
  fireEvent.click(screen.getByText(m.camera))
  expect(date.value).toBe("2024-06-15")
  const blob = new Blob()
  vi.mocked(save).mockResolvedValue({ blob, name: "dated-photos.zip" })
  fireEvent.click(screen.getByText(m.zip))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(blob, "dated-photos.zip")
  )
})
test("rejects unsupported batches and prevents a late read from replacing a newer error", async () => {
  const pick = setup()
  pick(...Array(21).fill(a))
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  vi.mocked(openPhoto)
    .mockImplementationOnce(() => new Promise(() => {}))
    .mockRejectedValueOnce(new Error())
  pick(a)
  fireEvent.click(screen.getByText(m.cancel))
  pick(b)
  expect((await screen.findByRole("alert")).textContent).toContain("b.jpg")
})
