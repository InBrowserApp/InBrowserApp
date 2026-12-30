import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result, type Input } from "./core/bookmarks"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("switches the comparison scope, downloads and clears the result", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: Input) {
        this.onmessage(new MessageEvent("message", { data: await convert(f) }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText(m.copy)
  fireEvent.change(screen.getByLabelText(m.scope), { target: { value: "all" } })
  await screen.findByText(m.download)
  expect(container.querySelectorAll("li")).toHaveLength(2)
  fireEvent.change(screen.getByLabelText(m.keep), { target: { value: "last" } })
  fireEvent.click(await screen.findByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("bookmarks-cleaned.html")
  expect((await blob.text()).match(/<DT><A/g)).toHaveLength(2)
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [new File([s], "x.html")] },
    })
  const link = '<a href="https://example.org"></a>'
  load("<dl>" + link.repeat(52) + "</dl>")
  await screen.findByText(m.limit)
  load("<dl>" + link + "</dl>")
  await screen.findByText(m.none)
  load("x")
  await screen.findByText(m.empty)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByText(m.empty)).toBeNull()
})
test("reports a worker error", () => {
  vi.stubGlobal(
    "Worker",
    class {
      constructor() {
        throw Error()
      }
    }
  )
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText(m.error)
})
