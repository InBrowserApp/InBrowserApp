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
const id = "7361234567890123456"
const Link = "https://www.tiktokv.com/share/video/" + id + "/"
const row = { Link, Date: "2024-02-29 19:32:20" }
const history = (VideoList: unknown[]) =>
  JSON.stringify({ "Your Activity": { "Watch History": { VideoList } } })
const read = (rows: unknown[]) => analyze(file(history(rows)))

test("groups exact IDs, keeps calendar dates and ignores unrelated activity", async () => {
  const VideoList = [
    row,
    {
      Link: "https://www.tiktok.com/@a.b/video/" + id + "?lang=en",
      Date: "2024-02-29T23:55:00-08:00",
    },
    { Link: Link.replace(id, "7361234567890123457"), Date: "2023-02-29" },
    { Link },
    { Link: "https://tiktok.com.example/video/" + id },
    null,
    {},
    { Link: 123 },
  ]
  const result = await read(VideoList)
  expect(result).toEqual({
    total: 4,
    distinct: 2,
    repeats: 2,
    missing: 2,
    skipped: 4,
    videos: [
      { label: id, count: 3 },
      { label: "7361234567890123457", count: 1 },
    ],
    days: [{ label: "2024-02-29", count: 2 }],
  })
  expect(
    await analyze(
      file(
        JSON.stringify({
          "Your Activity": {},
          Activity: {
            "Video Browsing History": { VideoList },
            "Like List": { VideoList: [row] },
          },
        })
      )
    )
  ).toEqual(result)
})
test("limits rankings without dropping counts", async () => {
  const rows = Array.from({ length: 12 }, (_, i) => ({
    Link: Link.replace(id, String(700000000000000n + BigInt(i))),
    Date: "2025-01-" + String(i + 1).padStart(2, "0"),
  }))
  const result = await read([...rows, rows[11]])
  expect(result).toMatchObject({
    total: 13,
    distinct: 12,
    repeats: 1,
    days: expect.arrayContaining([{ label: "2025-01-12", count: 2 }]),
  })
  if (typeof result !== "string") {
    expect(result.days).toHaveLength(10)
    expect(result.videos).toHaveLength(10)
    expect(result.videos[0]?.count).toBe(2)
  }
})
test("distinguishes empty, unrelated, malformed and oversized exports", async () => {
  expect(await read([])).toBe("empty")
  expect(await read([{ Link: "https://example.com/video/" + id }])).toBe(
    "empty"
  )
  expect(await analyze(file('{"Video":{"Videos":{"VideoList":[]}}}'))).toBe(
    "error"
  )
  expect(await analyze(new File([new Uint8Array([255])], "invalid.json"))).toBe(
    "error"
  )
  expect(await analyze({ size: 64 * 1024 * 1024 + 1 } as File)).toBe("large")
  expect(await read(Array(500001).fill(0))).toBe("large")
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
  await screen.findByText(m.days)
  expect(screen.queryByRole("link")).toBeNull()
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("5 — 7000000000000000001")
    )
  )
  const load = (text: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(text)] },
    })
  load(history([{ Link }, {}]))
  expect((await screen.findByRole("link")).getAttribute("href")).toBe(
    "https://www.tiktok.com/share/video/" + id + "/"
  )
  expect(screen.queryByText(m.days)).toBeNull()
  load(history([]))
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

test("bounds dense and deeply nested metadata before parsing", async () => {
  for (const other of [
    "[".repeat(129) + "]".repeat(129),
    "[" + "{},".repeat(600000) + "{}]",
    "[" + "0,".repeat(2000001) + "0]",
  ]) {
    const raw = '{"ignored":' + other + "," + history([row]).slice(1)
    expect(await analyze(file(raw))).toBe("large")
  }
})
test("keeps videos with non-calendar dates out of the day ranking only", async () => {
  expect(
    await read([
      { Link, Date: "yesterday" },
      { Link, Date: "2025-13-01" },
    ])
  ).toMatchObject({ total: 2, distinct: 1, repeats: 1, missing: 2, days: [] })
})
