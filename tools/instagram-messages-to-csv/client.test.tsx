import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result, type Request } from "./core/messages"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "messages.json")
const message = {
  sender_name: "Alex",
  timestamp_ms: 1704067200000,
  content: "Example",
}
test("exports all rows and removes stale results when replaced", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: Request) {
        this.onmessage(new MessageEvent("message", { data: await convert(f) }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText("☕ 10:30?")
  screen.getByText("example-messages.json")
  expect(screen.queryByText(m.skipped)).toBeNull()
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.changeFile })
  )
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  load(JSON.stringify({ messages: [...Array(12).fill(message), null] }))
  await screen.findByText("12")
  screen.getByText(m.skipped)
  expect(screen.getByText("messages.json")).toBeTruthy()
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("instagram-messages.csv")
  expect((await blob.text()).trim().split("\r\n")).toHaveLength(13)
  expect(screen.getAllByText("—")).toHaveLength(10)
  load('{"messages":[]}')
  expect(screen.queryByText(m.download)).toBeNull()
  await screen.findByText(m.empty)
  load(JSON.stringify({ messages: [null, {}] }))
  const error = await screen.findByRole("alert")
  expect(error.textContent).toContain(m.skipped + " 2")
  expect(screen.queryByText(m.download)).toBeNull()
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

test("can enable repair before selecting files or rerun a loaded export", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(data: Request) {
        this.onmessage(
          new MessageEvent("message", { data: await convert(data) })
        )
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByLabelText(m.repair))
  const f = file(
    JSON.stringify({ messages: [{ ...message, content: "cafÃ©" }] })
  )
  fireEvent.change(container.querySelector("input[type=file]")!, {
    target: { files: [f, f] },
  })
  await screen.findAllByText("café")
  fireEvent.click(screen.getByLabelText(m.repair))
  await screen.findAllByText("cafÃ©")
})
