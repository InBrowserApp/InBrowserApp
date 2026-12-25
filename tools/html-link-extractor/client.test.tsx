import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import HtmlLinkExtractor from "./client"
import { extract, type Request, type Result } from "./core/links"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("clears stale exports, resolves relative links and protects CSV cells", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      postMessage(data: Request) {
        this.onmessage(new MessageEvent("message", { data: extract(data) }))
      }
      terminate() {}
    }
  )
  render(<HtmlLinkExtractor messages={m} />)
  const source = screen.getByLabelText(m.source)
  const button = (name: string) => screen.getByRole("button", { name })
  fireEvent.click(button(m.example))
  await screen.findByText("https://example.org/prices")
  fireEvent.change(source, {
    target: { value: '<a href="item" rel="@name">=1+1</a>' },
  })
  expect(button(m.download)).toHaveProperty("disabled", true)
  await screen.findByText("https://example.org/docs/item")
  fireEvent.click(button(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("links.csv")
  expect(await blob.text()).toContain(
    `https://example.org/docs/item,"'=1+1","'@name"`
  )
  fireEvent.change(screen.getByLabelText(m.page), {
    target: { value: "example.org" },
  })
  expect(screen.getByText(m.badPage)).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.clear))
  expect(source).toHaveProperty("value", "")
})
