import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { analyze, type Result } from "./core/stats"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "history.json")
const titleUrl = "https://youtube.com/watch?v=Example0001"
const url = "https://www.youtube.com/channel/UCabc"
const entry = { titleUrl, title: "X & Y", subtitles: [{ name: "A", url }] }
const read = (rows: unknown[]) => analyze(file(JSON.stringify(rows)))
test("reads equivalent Takeout exports and groups by ID across URL changes", async () => {
  const html =
    '<div class="content-cell">Watched <a href="' +
    titleUrl +
    '">X &amp; Y</a><br><a href="' +
    url +
    '">A</a><br>Today</div>'
  expect(await analyze(file(html))).toEqual(await read([entry]))
  expect(
    await read([
      entry,
      {
        ...entry,
        titleUrl: "https://youtube.com/shorts/Example0001",
        subtitles: [{ name: "B", url: url + "?x" }],
      },
      { ...entry, subtitles: [{ name: "A", url: url + "2" }] },
      { titleUrl },
      {},
      null,
    ])
  ).toEqual({
    total: 4,
    distinct: 1,
    repeats: 3,
    skipped: 2,
    missing: 1,
    videos: [{ label: "X & Y", count: 4 }],
    channels: [
      { label: "A", count: 2 },
      { label: "A", count: 1 },
    ],
  })
})
test("uses the first available title and channel name in either order", async () => {
  const sparse = { titleUrl, subtitles: [{ url }] }
  for (const rows of [
    [sparse, entry],
    [entry, sparse],
  ]) {
    expect(await read(rows)).toMatchObject({
      videos: [{ label: "X & Y", count: 2 }],
      channels: [{ label: "A", count: 2 }],
    })
  }
})
test("uses ID labels or exact names and caps lists without cutting surrogate pairs", async () => {
  expect(
    await read([
      { titleUrl, subtitles: [{ url }] },
      { titleUrl, subtitles: [{ name: " A " }] },
      { titleUrl, subtitles: [{ name: "A" }] },
    ])
  ).toMatchObject({
    videos: [{ label: "Example0001", count: 3 }],
    channels: [
      { label: "A", count: 2 },
      { label: "UCabc", count: 1 },
    ],
  })
  expect(
    await read([{ titleUrl, subtitles: [{ url: url + "x".repeat(10000) }] }])
  ).toMatchObject({
    channels: [{ label: "UCabc" + "x".repeat(194) + "…", count: 1 }],
  })
  const rows = Array.from({ length: 12 }, (_, i) => ({
    titleUrl: "https://youtu.be/" + String(i).padStart(11, "0"),
    title: "x".repeat(198) + "🙂more",
  }))
  const data = await read(rows)
  if (typeof data === "string") throw Error(data)
  expect(data.videos).toHaveLength(10)
  expect(data.videos[0]?.label).toBe("x".repeat(198) + "…")
  expect(data.distinct).toBe(12)
})
test("replaces results, copies a plain text summary and restores focus", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File) {
        this.onmessage(new MessageEvent("message", { data: await analyze(f) }))
      }
      terminate() {}
    }
  )
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText("City Walks")
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("7 — City Walks")
    )
  )
  const load = (text: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(text)] },
    })
  load(JSON.stringify([{ titleUrl }, {}]))
  await screen.findByText("Example0001")
  expect(screen.queryByText(m.channels)).toBeNull()
  load("[]")
  await screen.findByText(m.empty)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement?.textContent).toContain(m.chooseFile)
})
test("reports unavailable worker", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})
test("worker returns file errors", async () => {
  const worker = {
    postMessage: vi.fn(),
    onmessage: undefined as unknown as (e: { data: File }) => Promise<void>,
  }
  vi.stubGlobal("self", worker)
  await import("./worker")
  await worker.onmessage({ data: file("{") })
  expect(worker.postMessage).toHaveBeenCalledWith("error")
})
