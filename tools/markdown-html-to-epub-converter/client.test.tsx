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
import { convertManuscript } from "./convert"
import messages from "./messages/en.json"

vi.mock("./convert", () => ({ convertManuscript: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

it("imports HTML, downloads the book, and clears the old result when edited", async () => {
  const content = "<h1>Field Notes</h1><p>On the coast.</p>"
  const file = new Blob(["epub"], { type: "application/epub+zip" })
  vi.mocked(convertManuscript).mockResolvedValueOnce({
    file,
    filename: "Field Notes.epub",
    title: "Field Notes",
    chapterCount: 2,
    missing: true,
    unresolved: false,
  })
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  const editor = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: messages.source,
  })
  fireEvent.change(input, {
    target: { files: [new File([content], "draft.HTML")] },
  })
  await screen.findByDisplayValue(content)
  fireEvent.click(screen.getByRole("button", { name: messages.convert }))
  await screen.findByRole("heading", { name: messages.ready })
  expect(convertManuscript).toHaveBeenCalledWith(
    expect.objectContaining({ source: content, format: "html" }),
    expect.any(AbortSignal),
    messages
  )
  expect(screen.getByText(messages.missingImages)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  expect(downloadBlob).toHaveBeenCalledWith(file, "Field Notes.epub")

  const unreadable = new File([], "unreadable.md")
  vi.spyOn(unreadable, "text").mockRejectedValueOnce(new Error("Read failed"))
  fireEvent.change(input, { target: { files: [unreadable] } })
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.fileError
  )
  expect(editor.value).toBe(content)
  expect(screen.getByRole("heading", { name: messages.ready })).toBeTruthy()

  fireEvent.change(editor, { target: { value: "Revised notes." } })
  expect(screen.queryByRole("heading", { name: messages.ready })).toBeNull()
})

it("preserves source when conversion fails and allows a retry", async () => {
  vi.mocked(convertManuscript)
    .mockRejectedValueOnce(new Error("empty"))
    .mockRejectedValueOnce(new Error("unexpected"))
  render(<Client messages={messages} lang="en" />)
  const editor = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: messages.source,
  })
  const convert = screen.getByRole("button", { name: messages.convert })
  expect((convert as HTMLButtonElement).disabled).toBe(true)
  fireEvent.change(editor, { target: { value: "<!-- note -->" } })
  fireEvent.click(convert)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.empty)
  expect(editor.value).toBe("<!-- note -->")
  fireEvent.click(convert)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
})

it("keeps focus during conversion and stops obsolete work when a new file is selected", async () => {
  let finishConversion!: (
    output: Awaited<ReturnType<typeof convertManuscript>>
  ) => void
  vi.mocked(convertManuscript).mockReturnValueOnce(
    new Promise((resolve) => {
      finishConversion = resolve
    })
  )
  const { container } = render(<Client messages={messages} lang="en" />)
  const editor = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: messages.source,
  })
  fireEvent.change(editor, { target: { value: "# Old manuscript" } })
  const submit = screen.getByRole<HTMLButtonElement>("button", {
    name: messages.convert,
  })
  submit.focus()
  fireEvent.click(submit)
  expect(document.activeElement).toBe(submit)
  expect(submit.getAttribute("aria-disabled")).toBe("true")
  await waitFor(() => expect(convertManuscript).toHaveBeenCalledTimes(1))
  fireEvent.submit(submit.form!)

  let finishImport!: (source: string) => void
  const replacement = new File([], "next.md")
  vi.spyOn(replacement, "text").mockReturnValueOnce(
    new Promise((resolve) => {
      finishImport = resolve
    })
  )
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  fireEvent.change(input, { target: { files: [replacement] } })
  expect(vi.mocked(convertManuscript).mock.lastCall?.[1].aborted).toBe(true)
  expect(editor.value).toBe("# Old manuscript")
  await act(async () => {
    finishConversion({
      file: new Blob(),
      filename: "Old manuscript.epub",
      title: "Old manuscript",
      chapterCount: 1,
      missing: false,
      unresolved: false,
    })
    finishImport("# Replacement")
  })

  expect(convertManuscript).toHaveBeenCalledTimes(1)
  expect(editor.value).toBe("# Replacement")
  expect(screen.queryByRole("heading", { name: messages.ready })).toBeNull()
})
