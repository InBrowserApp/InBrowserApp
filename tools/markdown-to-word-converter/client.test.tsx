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
import Client from "./client"
import { convertMarkdown } from "./convert"
import messages from "./messages/en.json"

vi.mock("./convert", () => ({ convertMarkdown: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

it("imports an editable Markdown file, uses its name, and recovers from unreadable input", async () => {
  const source = "# Plan de réunion"
  const output = new Blob()
  vi.mocked(convertMarkdown).mockResolvedValue({
    file: output,
    imagesOmitted: true,
  })
  const { container } = render(<Client messages={messages} />)
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  fireEvent.change(input, {
    target: { files: [new File([source], "Plan.markdown")] },
  })
  const editor = (await screen.findByDisplayValue(
    source
  )) as HTMLTextAreaElement
  fireEvent.change(editor, { target: { value: source + "\n\nAgenda" } })
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  await screen.findByText(messages.imagesOmitted)
  expect(downloadBlob).toHaveBeenCalledWith(output, "Plan.docx")
  expect(convertMarkdown).toHaveBeenCalledWith(source + "\n\nAgenda")

  const unreadable = new File([new Uint8Array([0xff])], "broken.md")
  fireEvent.change(input, { target: { files: [unreadable] } })
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.fileError
  )
  expect(editor.value).toBe(source + "\n\nAgenda")
})

it("offers a usable example and lets the user correct conversion failures", async () => {
  vi.mocked(convertMarkdown)
    .mockResolvedValueOnce(null)
    .mockRejectedValueOnce(new Error("Write failed"))
    .mockResolvedValueOnce({ file: new Blob(), imagesOmitted: false })
  render(<Client messages={messages} />)
  const status = screen.getByRole("status")
  const download = screen.getByRole<HTMLButtonElement>("button", {
    name: messages.download,
  })
  expect(download.disabled).toBe(true)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const editor = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: messages.source,
  })
  expect(editor.value).toBe(messages.exampleSource)
  expect(document.activeElement).toBe(editor)
  fireEvent.click(download)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.empty)
  expect(editor.value).toBe(messages.exampleSource)
  expect(screen.getByRole("status")).toBe(status)
  fireEvent.click(download)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
  fireEvent.click(download)
  await screen.findByText(messages.ready)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "document.docx")
})

it("waits for a selected file before allowing another download", async () => {
  const file = new File([], "Replacement.md")
  let finish!: (contents: ArrayBuffer) => void
  vi.spyOn(file, "arrayBuffer").mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  vi.mocked(convertMarkdown).mockResolvedValueOnce({
    file: new Blob(),
    imagesOmitted: false,
  })
  const { container } = render(<Client messages={messages} />)
  const picker =
    container.querySelector<HTMLInputElement>('input[type="file"]')!
  const editor = screen.getByRole<HTMLTextAreaElement>("textbox")
  const download = screen.getByRole("button", { name: messages.download })
  fireEvent.change(editor, { target: { value: "# Previous draft" } })
  fireEvent.change(picker, { target: { files: [file] } })
  expect(editor.value).toBe("# Previous draft")
  expect(editor.disabled).toBe(false)
  expect(download.getAttribute("aria-disabled")).toBe("true")
  fireEvent.click(download)
  expect(convertMarkdown).not.toHaveBeenCalled()

  await act(async () =>
    finish(new TextEncoder().encode("# Replacement").buffer)
  )
  expect(editor.value).toBe("# Replacement")
  expect(download.getAttribute("aria-disabled")).toBeNull()
  fireEvent.click(download)
  await screen.findByText(messages.ready)
  expect(convertMarkdown).toHaveBeenCalledWith("# Replacement")
  expect(downloadBlob).toHaveBeenCalledWith(
    expect.any(Blob),
    "Replacement.docx"
  )
})

it("does not download an obsolete conversion after the source changes", async () => {
  let finish!: (output: Awaited<ReturnType<typeof convertMarkdown>>) => void
  vi.mocked(convertMarkdown).mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  render(<Client messages={messages} />)
  const editor = screen.getByRole("textbox")
  fireEvent.change(editor, { target: { value: "First draft" } })
  const download = screen.getByRole("button", { name: messages.download })
  download.focus()
  fireEvent.click(download)
  expect(document.activeElement).toBe(download)
  expect(download.getAttribute("aria-disabled")).toBe("true")
  await waitFor(() => expect(convertMarkdown).toHaveBeenCalledTimes(1))
  fireEvent.click(download)
  fireEvent.change(editor, { target: { value: "Revised draft" } })
  await act(async () => finish({ file: new Blob(), imagesOmitted: false }))
  expect(downloadBlob).not.toHaveBeenCalled()
  expect(convertMarkdown).toHaveBeenCalledTimes(1)
  expect(screen.getByDisplayValue("Revised draft")).toBe(editor)
})
