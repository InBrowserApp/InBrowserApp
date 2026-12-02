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
import ChessBoardEditor from "./client"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

function button(name: string) {
  return screen.getByRole("button", { name })
}

function square(coordinate: string) {
  return within(screen.getByRole("group", { name: messages.board })).getByRole(
    "button",
    { name: new RegExp(`^${coordinate}(?: · |$)`) }
  )
}

function click(name: string) {
  fireEvent.click(button(name))
}

test("records a legal move with board keys and steps through the result", () => {
  render(<ChessBoardEditor messages={messages} />)
  const origin = square("e2")
  origin.focus()
  fireEvent.click(origin)
  fireEvent.keyDown(origin, { key: "ArrowUp" })
  expect(document.activeElement).toBe(square("e3"))
  fireEvent.keyDown(square("e3"), { key: "ArrowUp" })
  expect(document.activeElement).toBe(square("e4"))
  fireEvent.click(square("e4"))
  expect(square("e4").getAttribute("aria-label")).toContain(messages.pieces.P)
  expect(screen.getByLabelText<HTMLTextAreaElement>("PGN").value).toBe(
    "1. e4 *"
  )
  click(messages.first)
  expect(square("e2").getAttribute("aria-label")).toContain(messages.pieces.P)
  fireEvent.click(square("d2"))
  expect(square("d2").getAttribute("aria-pressed")).toBe("false")
  click(messages.next)
  expect(button("1. e4").getAttribute("aria-current")).toBe("step")
  click(messages.previous)
  click(messages.last)
  click(messages.flip)
  expect(
    screen.getByRole("group", { name: messages.board }).firstElementChild
  ).toBe(square("h1"))
  click(messages.newGame)
  expect(screen.getByLabelText<HTMLTextAreaElement>("PGN").value).toBe("*")
})

test("loads a PGN example, keeps failed edits, and exports a valid correction", () => {
  render(<ChessBoardEditor messages={messages} />)
  click(messages.example)
  click("2. Nf3")
  expect(square("f3").getAttribute("aria-label")).toContain(messages.pieces.N)
  const pgn = screen.getByLabelText<HTMLTextAreaElement>("PGN")
  fireEvent.change(pgn, { target: { value: "1. e5 *" } })
  click(messages.loadPgn)
  expect(screen.getByRole("alert").textContent).toContain(messages.invalidPgn)
  expect(pgn.value).toBe("1. e5 *")
  expect(square("f3").getAttribute("aria-label")).toContain(messages.pieces.N)
  expect((button(messages.downloadPgn) as HTMLButtonElement).disabled).toBe(
    true
  )
  fireEvent.change(pgn, { target: { value: "1. e4 c5 *" } })
  click(messages.loadPgn)
  click(messages.last)
  expect(square("c5").getAttribute("aria-label")).toContain(messages.pieces.p)
  expect((button(messages.downloadPgn) as HTMLButtonElement).disabled).toBe(
    false
  )
  click(messages.downloadPgn)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "game.pgn")
})

test("edits a position, preserves an invalid FEN, and starts from a corrected one", () => {
  render(<ChessBoardEditor messages={messages} />)
  click(messages.setup)
  const fen = screen.getByLabelText<HTMLTextAreaElement>("FEN")
  fireEvent.click(
    screen.getByLabelText(`${messages.white} · ${messages.kingside}`)
  )
  expect(fen.value.split(" ")[2]).toBe("Qkq")
  click(messages.black)
  expect(fen.value.split(" ")[1]).toBe("b")
  click(messages.clear)
  click(messages.pieces.K)
  fireEvent.click(square("e1"))
  click(messages.movePieces)
  fireEvent.click(square("e1"))
  fireEvent.click(square("d1"))
  expect(square("d1").getAttribute("aria-label")).toContain(messages.pieces.K)
  click(messages.erase)
  fireEvent.click(square("d1"))
  click(messages.playPosition)
  expect(screen.getByRole("alert").textContent).toContain(
    messages.invalidPosition
  )
  fireEvent.change(fen, { target: { value: "test FEN" } })
  click(messages.loadFen)
  expect(fen.value).toBe("test FEN")
  expect(screen.getByRole("alert").textContent).toContain(messages.invalidFen)
  fireEvent.change(fen, {
    target: { value: "4k3/P7/8/8/8/8/8/4K3 w - - 0 14" },
  })
  click(messages.loadFen)
  click(messages.playPosition)
  fireEvent.click(square("a7"))
  fireEvent.click(square("a8"))
  expect(screen.getByText(messages.promotion)).toBeTruthy()
  fireEvent.click(square("e1"))
  click(messages.cancel)
  fireEvent.click(square("a8"))
  click(messages.pieces.N)
  expect(square("a8").getAttribute("aria-label")).toContain(messages.pieces.N)
  expect(screen.getByLabelText<HTMLTextAreaElement>("PGN").value).toContain(
    "14. a8=N *"
  )
  click(messages.setup)
  expect(screen.getByLabelText<HTMLTextAreaElement>("FEN").value).toContain(
    "N3k3/"
  )
  click(messages.start)
  click(messages.game)
})

test("opens a local PGN and handles a file read failure in place", async () => {
  const { container } = render(<ChessBoardEditor messages={messages} />)
  const picker = container.querySelector<HTMLInputElement>("input[type=file]")!
  const open = vi.spyOn(picker, "click").mockImplementation(() => {})
  click(messages.openPgn)
  expect(open).toHaveBeenCalledOnce()
  fireEvent.change(picker, {
    target: { files: [new File(["1. d4 *"], "game.pgn")] },
  })
  await waitFor(() => expect(button("1. d4")).toBeTruthy())
  const bad = new File([], "bad.pgn")
  vi.spyOn(bad, "text").mockRejectedValueOnce(new Error("read failure"))
  fireEvent.change(picker, { target: { files: [bad] } })
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toContain(messages.fileError)
  )
  expect(button("1. d4")).toBeTruthy()
})
