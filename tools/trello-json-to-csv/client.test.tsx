import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/board"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "board.json")
const visit = { name: "Example", idList: "backlog", due: "2025-01-01" }
const board = (cards: unknown[]) => JSON.stringify({ cards, lists: [] })
test("exports all rows and removes stale results when replaced", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File[]) {
        this.onmessage(new MessageEvent("message", { data: await convert(f) }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText("Ana; Sam")
  expect(screen.queryByText(m.skipped)).toBeNull()
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.changeFile })
  )
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  load(board(Array(12).fill(visit)))
  await screen.findByText("12")
  expect(screen.getByText("board.json")).toBeTruthy()
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("trello-cards.csv")
  expect((await blob.text()).trim().split("\r\n")).toHaveLength(13)
  expect(screen.getAllByText("—")).toHaveLength(10)
  load("[]")
  expect(screen.queryByText(m.download)).toBeNull()
  await screen.findByText(m.error)
  load(board([]))
  await screen.findByText(m.empty)
  load(board([null, { name: " " }]))
  const error = await screen.findByRole("alert")
  expect(error.textContent).toContain(m.skipped + " 2")
  expect(screen.queryByText(m.download)).toBeNull()
  fireEvent.change(container.querySelector("input")!, {
    target: { files: [file("[]"), file("[]")] },
  })
  await screen.findByText(m.error)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.chooseFile })
  )
})
test("reports an unavailable worker", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})

test("clearing an active import stops its worker and returns to the file picker", () => {
  const terminate = vi.fn()
  vi.stubGlobal(
    "Worker",
    class {
      postMessage() {}
      terminate = terminate
    }
  )
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("status").textContent).toBe(m.busy)
  fireEvent.click(screen.getByText(m.clear))
  expect(terminate).toHaveBeenCalledOnce()
  expect(screen.queryByRole("status")).toBeNull()
  expect(screen.queryByText(m.download)).toBeNull()
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.chooseFile })
  )
})
