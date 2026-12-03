import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

it("opens samples, filters findings, resets on replacement, and downloads the complete report", async () => {
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: "Try XLIFF example" }))
  expect(
    screen
      .getAllByRole("listitem")
      .some((item) => item.textContent === "{count}")
  ).toBe(true)
  fireEvent.change(screen.getByLabelText("Filter findings"), {
    target: { value: "missingTag" },
  })
  expect(
    screen.queryByText("Missing translation", { selector: "span" })
  ).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: "Download full CSV" }))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("example-findings.csv")
  expect(await blob.text()).toContain(",Missing translation,")
  fireEvent.click(screen.getByRole("button", { name: "Try PO example" }))
  expect(screen.getByLabelText("Filter findings")).toHaveProperty(
    "value",
    "all"
  )
  expect(
    screen.getByText("Needs review (fuzzy)", { selector: "span" })
  ).toBeTruthy()
})

it("reads a selected file and replaces it after an error", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector("input")!
  fireEvent.change(input, { target: { files: [new File(["bad"], "bad.po")] } })
  expect((await screen.findByRole("alert")).textContent).toContain(
    messages.invalidPo
  )
  fireEvent.change(input, {
    target: { files: [new File(['msgid "Hello"\nmsgstr "Hola"'], "valid.po")] },
  })
  expect(await screen.findByText(messages.clean)).toBeTruthy()
  expect(screen.queryByRole("alert")).toBeNull()
})

it("paginates long reports and preserves spreadsheet text", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector("input")!
  const text = Array.from(
    { length: 27 },
    (_, index) => 'msgid "=test ' + index + '"\nmsgstr ""'
  ).join("\n\n")
  fireEvent.change(input, { target: { files: [new File([text], "large.po")] } })
  await screen.findByText("1–25 / 27")
  fireEvent.click(screen.getByRole("button", { name: "Next" }))
  expect(screen.getByText("26–27 / 27")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: "Previous" }))
  expect(screen.getByText("1–25 / 27")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: "Download full CSV" }))
  const [blob] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(await blob.text()).toContain('"\'=test 26"')
})

it("keeps the new result when an older file finishes reading", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector("input")!
  const file = new File([], "old.po")
  let resolve: (data: ArrayBuffer) => void = () => {}
  vi.spyOn(file, "arrayBuffer").mockImplementation(
    () =>
      new Promise((done) => {
        resolve = done
      })
  )
  fireEvent.change(input, { target: { files: [file] } })
  expect(screen.getByText(messages.opening)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: "Try PO example" }))
  resolve(new Uint8Array([255]).buffer)
  await waitFor(() => expect(screen.getByText("example.po")).toBeTruthy())
  expect(screen.queryByRole("alert")).toBeNull()
})
