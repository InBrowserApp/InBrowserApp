import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { renderPage } from "./render"

const mocks = vi.hoisted(() => ({ page: vi.fn(), downloadBlob: vi.fn() }))
vi.mock("@tool/hwp-viewer/document", () => ({
  useDocument: (file: File | null) =>
    file && {
      file,
      ...(file.name.endsWith(".hwp")
        ? { document: { total: 2, page: mocks.page } }
        : file.size
          ? { error: m.invalid }
          : {}),
    },
}))
vi.mock("@workspace/ui/lib/download-blob", () => mocks)
const source = { page: mocks.page, total: 2, dispose: vi.fn() }
const ctx = { fillRect: vi.fn(), drawImage: vi.fn() }
function upload(file: File) {
  fireEvent.change(screen.getByLabelText(m.open, { selector: "input" }), {
    target: { files: [file] },
  })
}
beforeEach(() => {
  vi.resetAllMocks()
  mocks.page.mockResolvedValue({ width: 793.7, height: 1122.48, svg: "<svg/>" })
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:img")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  vi.stubGlobal(
    "Image",
    class {
      async decode() {}
    }
  )
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D
  )
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(
    (callback, type) => callback(new Blob(["image"], { type }))
  )
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})
it("previews a page, navigates and exports the correct double-sized JPEG on white", async () => {
  render(<Client messages={m} />)
  expect(screen.getByText(m.drop)).toBeTruthy()
  upload(new File(["sample"], "기록.hwp"))
  await screen.findByRole("img")
  fireEvent.click(screen.getByLabelText(m.next))
  await screen.findByRole("img")
  fireEvent.change(screen.getByLabelText(m.format), {
    target: { value: "jpg" },
  })
  fireEvent.change(screen.getByLabelText(m.scale), { target: { value: "2" } })
  fireEvent.click(screen.getByRole("button", { name: m.download }))
  await waitFor(() =>
    expect(mocks.downloadBlob).toHaveBeenCalledWith(
      expect.objectContaining({ type: "image/jpeg" }),
      "기록-page-2.jpg"
    )
  )
  expect(mocks.page).toHaveBeenLastCalledWith(1)
  expect(ctx).toMatchObject({ fillStyle: "white" })
  expect(ctx.fillRect).toHaveBeenLastCalledWith(0, 0, 1587, 2245)
  expect(ctx.drawImage).toHaveBeenLastCalledWith(
    expect.anything(),
    0,
    0,
    1587,
    2245
  )
})
it("shows loading and document failures", () => {
  render(<Client messages={m} />)
  upload(new File([], "loading"))
  expect(screen.getByText(m.reading)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  upload(new File(["bad"], "broken"))
  expect(screen.getByText(m.invalid)).toBeTruthy()
})
it("stops before exporting an incomplete page and releases SVG URLs on encoding errors", async () => {
  const convert = () =>
    renderPage(source)(1, "webp", 1, new AbortController().signal)
  mocks.page.mockResolvedValueOnce({ limited: true })
  await expect(convert()).rejects.toThrow("Unsupported")
  vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValueOnce(null)
  await expect(convert()).rejects.toThrow("Canvas")
  vi.mocked(HTMLCanvasElement.prototype.toBlob).mockImplementationOnce((cb) =>
    cb(new Blob([], { type: "image/png" }))
  )
  await expect(convert()).rejects.toThrow("encoding")
  expect(URL.revokeObjectURL).toHaveBeenCalledTimes(2)
})

it("prevents incomplete exports and clears a previous failure on navigation", async () => {
  render(<Client messages={m} />)
  upload(new File(["sample"], "record.hwp"))
  await screen.findByRole("img")
  mocks.page.mockResolvedValueOnce({ width: 6000, height: 6000 })
  const save = screen.getByRole("button", {
    name: m.download,
  }) as HTMLButtonElement
  fireEvent.click(save)
  await screen.findByText(m.downloadError)
  mocks.page.mockResolvedValueOnce({ limited: true })
  fireEvent.click(screen.getByLabelText(m.next))
  await screen.findByText(m.unsupported)
  expect(screen.queryByText(m.downloadError)).toBeNull()
  expect(save.disabled).toBe(true)
  fireEvent.change(screen.getByLabelText(m.scope), {
    target: { value: "range" },
  })
  fireEvent.change(screen.getByLabelText(m.last), { target: { value: "1" } })
  expect(save.disabled).toBe(false)
})

it("lets a new export finish independently of a cancelled request", async () => {
  render(<Client messages={m} />)
  upload(new File(["sample"], "record.hwp"))
  await screen.findByRole("img")
  let resolve!: (page: object) => void
  mocks.page.mockReturnValueOnce(
    new Promise((done) => {
      resolve = done
    })
  )
  const save = screen.getByRole("button", {
    name: m.download,
  }) as HTMLButtonElement
  fireEvent.click(save)
  fireEvent.click(screen.getByRole("button", { name: m.cancel }))
  expect(save.disabled).toBe(false)
  fireEvent.click(save)
  resolve({})
  await waitFor(() => expect(mocks.downloadBlob).toHaveBeenCalledTimes(1))
  expect(screen.queryByText(m.downloadError)).toBeNull()
})
