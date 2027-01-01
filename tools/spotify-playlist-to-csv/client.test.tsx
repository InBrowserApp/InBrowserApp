import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/playlists"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "Playlist.json")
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
  await screen.findByText("Inside a Glacier")
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.changeFile })
  )
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "2" } })
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("spotify-playlist-2.csv")
  expect(await blob.text()).not.toContain("Morning")
  const load = (items: unknown[]) =>
    fireEvent.change(container.querySelector("input")!, {
      target: {
        files: [
          file(JSON.stringify({ playlists: [{ items }] })),
          file('{"playlists":[]}'),
        ],
      },
    })
  load(Array(12).fill(null))
  await screen.findByText("12")
  expect(screen.getByText("(+1) Playlist.json")).toBeTruthy()
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  expect(vi.mocked(downloadBlob).mock.calls[1]![1]).toBe(
    "spotify-playlists.csv"
  )
  load([])
  await screen.findByText(m.empty)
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
