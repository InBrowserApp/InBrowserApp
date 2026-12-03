import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import WordDocumentCleaner from "./client"
import { inspectDocx } from "./docx"
import messages from "./messages/en.json"

vi.mock("./docx", () => ({ inspectDocx: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const inspect = vi.mocked(inspectDocx)
const clean =
  vi.fn<
    (choices: {
      comments: boolean
      revisions: boolean
      properties: boolean
    }) => Promise<Blob>
  >()
const file = new File(["source"], "contract.DOCX")
const blob = new Blob(["clean"])
const findings = { comments: true, revisions: true, properties: false }
const button = (name: string) => screen.getByRole("button", { name })
const checkbox = (name: string) =>
  screen.getByRole<HTMLInputElement>("checkbox", { name })

beforeEach(() => {
  vi.resetAllMocks()
  inspect.mockResolvedValue({ findings, clean })
  clean.mockResolvedValue(blob)
})
afterEach(cleanup)

function setup() {
  const { container } = render(<WordDocumentCleaner messages={messages} />)
  return (next = file) =>
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [next] },
    })
}

function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason: Error) => void
  const promise = new Promise<T>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise
    reject = rejectPromise
  })
  return { promise, resolve, reject }
}

it("checks the file, lets the user keep a category, and downloads a clean copy", async () => {
  setup()()
  expect(screen.getByRole("status").textContent).toBe(messages.inspecting)
  await screen.findByRole("group", { name: messages.inspection })
  expect(checkbox(messages.comments).checked).toBe(true)
  expect(checkbox(messages.revisions).checked).toBe(true)
  expect(checkbox(messages.properties).disabled).toBe(true)
  fireEvent.click(checkbox(messages.comments))
  fireEvent.click(button(messages.cleanCopy))
  expect(await screen.findByText(messages.downloadReady)).toBeTruthy()
  expect(clean).toHaveBeenCalledWith({ ...findings, comments: false })
  expect(downloadBlob).toHaveBeenCalledWith(blob, "contract-cleaned.docx")
})

it("recovers from an unreadable file and an export failure, and can download as-is", async () => {
  const pick = setup()
  inspect.mockRejectedValueOnce(new Error("unreadable"))
  pick(new File([], "contract.doc"))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidFile
  )
  pick()
  await screen.findByRole("group", { name: messages.inspection })
  fireEvent.click(checkbox(messages.comments))
  fireEvent.click(checkbox(messages.revisions))
  clean.mockRejectedValueOnce(new Error("export"))
  fireEvent.click(button(messages.copy))
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.exportError
  )
  fireEvent.click(button(messages.copy))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(blob, "contract-copy.docx")
  )
})

it("ignores stale inspection and export completions after replacing a file", async () => {
  const pick = setup()
  const first = deferred<Awaited<ReturnType<typeof inspectDocx>>>()
  inspect.mockReturnValueOnce(first.promise)
  pick()
  await waitFor(() => expect(inspect).toHaveBeenCalledTimes(1))
  pick(new File([], "second.docx"))
  await screen.findByRole("group", { name: messages.inspection })
  await act(async () =>
    first.resolve({ findings: { ...findings, comments: false }, clean })
  )
  expect(checkbox(messages.comments).checked).toBe(true)

  const pending = deferred<Blob>()
  clean.mockReturnValueOnce(pending.promise)
  fireEvent.click(button(messages.cleanCopy))
  const busy = button(messages.preparing)
  expect(busy.getAttribute("aria-disabled")).toBe("true")
  fireEvent.click(busy)
  expect(clean).toHaveBeenCalledTimes(1)
  pick(new File([], "third.docx"))
  await screen.findByRole("group", { name: messages.inspection })
  await act(async () => pending.resolve(blob))
  expect(downloadBlob).not.toHaveBeenCalled()
  expect(button(messages.cleanCopy)).toBeTruthy()
})

it("ignores stale inspection and export failures after replacing a file", async () => {
  const pick = setup()
  const first = deferred<Awaited<ReturnType<typeof inspectDocx>>>()
  inspect.mockReturnValueOnce(first.promise)
  pick()
  await waitFor(() => expect(inspect).toHaveBeenCalledTimes(1))
  pick(new File([], "second.docx"))
  await screen.findByRole("group", { name: messages.inspection })
  await act(async () => first.reject(new Error("stale inspect")))
  const pending = deferred<Blob>()
  clean.mockReturnValueOnce(pending.promise)
  fireEvent.click(button(messages.cleanCopy))
  pick(new File([], "third.docx"))
  await screen.findByRole("group", { name: messages.inspection })
  await act(async () => pending.reject(new Error("stale export")))
  expect(screen.queryByRole("alert")).toBeNull()
})
