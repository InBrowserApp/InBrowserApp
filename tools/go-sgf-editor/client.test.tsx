import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import GoSgfEditor from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

function point(coordinate: string) {
  return within(screen.getByRole("group", { name: messages.board })).getByRole(
    "button",
    { name: new RegExp(`^${coordinate}(?: · |$)`) }
  )
}

test("navigates example variations and keeps comments when branching", () => {
  render(<GoSgfEditor messages={messages} />)
  click(messages.example)
  click(messages.next)
  expect(point("E5").getAttribute("aria-label")).toContain(messages.black)
  click("Variation 2 · E3")
  expect(point("E3").getAttribute("aria-label")).toContain(messages.white)
  click(messages.previous)
  click(messages.next)
  expect(point("E3").getAttribute("aria-label")).toContain(messages.white)
  fireEvent.change(screen.getByLabelText(messages.comment), {
    target: { value: "Try the lower side" },
  })
  click(messages.previous)
  const square = point("F5")
  square.focus()
  fireEvent.keyDown(square, { key: "ArrowUp" })
  expect(document.activeElement).toBe(point("F6"))
  fireEvent.click(point("F6"))
  expect(point("F6").getAttribute("aria-label")).toContain(messages.white)
  click(messages.pass)
  expect(screen.getByText("Move 3 · Pass")).toBeTruthy()
  const source = screen.getByLabelText<HTMLTextAreaElement>("SGF").value
  expect(source).toContain("W[eg]C[Try the lower side]")
  expect(source).toContain("W[fd]")
  expect(source).toContain("B[]")
  click(messages.downloadSgf)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "game.sgf")
  click(messages.first)
  click(messages.end)
  expect(point("F6").getAttribute("aria-label")).toContain(messages.white)
})

test("preserves the record after an illegal move or unsuccessful SGF edit", () => {
  render(<GoSgfEditor messages={messages} />)
  fireEvent.change(screen.getByLabelText(messages.boardSize), {
    target: { value: "9" },
  })
  click(messages.newGame)
  fireEvent.click(point("C5"))
  fireEvent.click(point("C5"))
  expect(screen.getByRole("alert").textContent).toContain(messages.illegalMove)
  click(messages.previous)
  const source = screen.getByLabelText<HTMLTextAreaElement>("SGF")
  fireEvent.change(source, { target: { value: "(;SZ[9]" } })
  click(messages.loadSgf)
  expect(screen.getByRole("alert").textContent).toContain(messages.invalidSgf)
  expect(source.value).toBe("(;SZ[9]")
  expect(
    (
      screen.getByRole("button", {
        name: messages.downloadSgf,
      }) as HTMLButtonElement
    ).disabled
  ).toBe(true)
  click(messages.discardDraft)
  expect(source.value).toContain("B[ce]")
  fireEvent.change(source, { target: { value: "(;SZ[9];B[dd])" } })
  click(messages.loadSgf)
  click(messages.next)
  expect(point("D6").getAttribute("aria-label")).toContain(messages.black)
})

test("opens a local record and reports a failed file read", async () => {
  const { container } = render(<GoSgfEditor messages={messages} />)
  const input = container.querySelector<HTMLInputElement>("input[type=file]")!
  const open = vi.spyOn(input, "click").mockImplementation(() => {})
  click(messages.openSgf)
  expect(open).toHaveBeenCalledOnce()
  const file = new File(["(;SZ[13]C[Opening])"], "game.sgf")
  fireEvent.change(input, { target: { files: [file] } })
  await waitFor(() =>
    expect(
      screen.getByLabelText<HTMLTextAreaElement>(messages.comment).value
    ).toBe("Opening")
  )
  vi.spyOn(file, "arrayBuffer").mockRejectedValueOnce(
    new Error("could not read file")
  )
  fireEvent.change(input, { target: { files: [file] } })
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toContain(messages.fileError)
  )
})
