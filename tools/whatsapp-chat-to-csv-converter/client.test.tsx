import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Request, type Result } from "./core/chat"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("updates ambiguous dates and removes stale downloads on replacement and clear", async () => {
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
  await screen.findByText(m.sampleTwo)
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.changeFile })
  )
  expect(screen.getAllByText("2026-04-05")).toHaveLength(2)
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "dayFirst" },
  })
  await screen.findByText(m.sampleOne)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("whatsapp-chat.csv")
  expect(await blob.text()).toContain("2026-05-04,09:30,Alex")
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [new File([s], "chat.txt")] },
    })
  load("2026-01-15, 15:00 - Someone left")
  await screen.findByText("—")
  expect(screen.queryByRole("combobox")).toBeNull()
  load("nothing")
  expect(screen.queryByText(m.download)).toBeNull()
  await screen.findByText(m.unrecognized)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByRole("alert")).toBeNull()
})
test("offers a retry on worker failure", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("alert").textContent).toBe(m.readError)
})
