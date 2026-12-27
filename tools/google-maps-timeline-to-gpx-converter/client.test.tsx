import { render, fireEvent, screen, cleanup } from "@testing-library/react"
import { test, expect, vi, afterEach } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Request, type Result } from "./core/timeline"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("filters the example by UTC day and prevents stale downloads", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(request: Request) {
        const data = convert(JSON.parse(await request.file.text()), request)
        this.onmessage(new MessageEvent("message", { data }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText(m.download)
  const from = screen.getByLabelText<HTMLInputElement>(m.from)
  from.setCustomValidity("Incomplete date")
  fireEvent.click(screen.getByText(m.download))
  expect(downloadBlob).not.toHaveBeenCalled()
  from.setCustomValidity("")
  const date = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  date(m.from, "2024-03-01")
  expect(screen.queryByText(m.download)).toBeNull()
  date(m.to, "2024-02-29")
  expect(screen.getByText(m.order)).toBeTruthy()
  date(m.to, "2024-03-01")
  fireEvent.click(screen.getByText(m.apply))
  fireEvent.click(await screen.findByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("timeline.gpx")
  expect((await blob.text()).match(/<trkpt /g)).toHaveLength(3)
  date(m.from, "2024-02-01")
  date(m.to, "2024-02-02")
  fireEvent.click(screen.getByText(m.apply))
  await screen.findByText(m.noMatch)
  const load = (data: unknown) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([JSON.stringify(data)], "test.json")] },
    })
  load({
    semanticSegments: [
      {
        timelinePath: [
          {},
          ...Array(6).fill({ point: "0,0", time: "2024-01-01T00:00:00Z" }),
        ],
      },
    ],
  })
  await screen.findByText(m.download)
  expect(screen.getByText(/Invalid points/)).toBeTruthy()
  expect(container.querySelectorAll("tbody tr")).toHaveLength(5)
  load([])
  await screen.findByText(m.empty)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.example)).toBeTruthy()
})
test("reports worker errors", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})
