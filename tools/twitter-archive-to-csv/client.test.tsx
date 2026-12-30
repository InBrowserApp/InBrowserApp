import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/posts"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "tweets.js")
const visit = {
  tweet: {
    id: "99",
    full_text: "Test",
    created_at: "Mon Jan 01 09:12:00 +0000 2024",
    favorite_count: "3",
  },
}
const archive = (items: unknown[]) =>
  "window.YTD.tweets.part0 = " + JSON.stringify(items)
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
  await screen.findByText("☕ → 🚆 #2024")
  expect(screen.queryByText(m.skipped)).toBeNull()
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.changeFile })
  )
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  load(archive(Array(12).fill(visit)))
  await screen.findByText("12")
  expect(screen.getByText("tweets.js")).toBeTruthy()
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("tweets.csv")
  expect((await blob.text()).trim().split("\r\n")).toHaveLength(13)
  expect(screen.getAllByText("—")).toHaveLength(10)
  load("not an archive")
  expect(screen.queryByText(m.download)).toBeNull()
  await screen.findByText(m.error)
  load(archive([]))
  await screen.findByText(m.empty)
  load(archive([null, { name: " " }]))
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
