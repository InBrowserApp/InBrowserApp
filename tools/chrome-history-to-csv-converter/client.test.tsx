import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/history"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "History.json")
const history = (visits: unknown[]) =>
  JSON.stringify({ "Browser History": visits })
const visit = {
  url: "https://Docs.example.org:8080/a?q=1",
  time_usec: "1704067200123456",
}
test("preserves microseconds and repeats without exporting client IDs", async () => {
  const result = await convert(
    file(
      history([
        {
          ...visit,
          title: "=2+3",
          page_transition: "LINK",
          client_id: "secret",
        },
        visit,
        { url: "about:blank", time_usec: 1 },
        { url: "not a URL", time_usec: 0, title: "a;=1+2" },
      ])
    )
  )
  if ("error" in result) throw Error(result.error)
  expect(result.sites).toBe(1)
  expect(result.preview[0]).toEqual([
    "2024-01-01T00:00:00.123456Z",
    "docs.example.org",
    "=2+3",
  ])
  expect(await result.file.text()).toBe(
    "\uFEFFvisited_utc,hostname,title,url,page_transition,time_usec\r\n" +
      '2024-01-01T00:00:00.123456Z,docs.example.org,"\'=2+3",https://Docs.example.org:8080/a?q=1,LINK,1704067200123456\r\n' +
      "2024-01-01T00:00:00.123456Z,docs.example.org,,https://Docs.example.org:8080/a?q=1,,1704067200123456\r\n" +
      "1970-01-01T00:00:00.000001Z,,,about:blank,,1\r\n" +
      "1970-01-01T00:00:00.000000Z,,a;'=1+2,not a URL,,0\r\n"
  )
})
test("bounds the preview without shortening CSV values", async () => {
  const title = "a".repeat(510) + "🙂end"
  const result = await convert(file(history([{ ...visit, title }])))
  if ("error" in result) throw Error(result.error)
  expect(result.preview[0]![2]).toBe("a".repeat(510) + "…")
  expect(await result.file.text()).toContain(title)
})
test("rejects missing, corrupt and oversized input", async () => {
  for (const v of [
    null,
    4,
    {},
    { ...visit, url: " " },
    { ...visit, title: 1 },
    { ...visit, page_transition: true },
    ...["-1", false, "", 1.2, -1, Number.MAX_SAFE_INTEGER + 1].map(
      (time_usec) => ({ ...visit, time_usec })
    ),
  ]) {
    expect(await convert(file(history([visit, v])))).toEqual({
      error: "invalid",
    })
  }
  for (const s of ["null", "123", "[]", '{"Browser History":{}}'])
    expect(await convert(file(s))).toEqual({ error: "invalid" })
  expect(await convert(file(history([])))).toEqual({ error: "empty" })
  expect(await convert(new File([new Uint8Array([255])], "bad"))).toEqual({
    error: "error",
  })
  expect(await convert({ size: 53e6 } as File)).toEqual({ error: "large" })
  expect(await convert(file(history(Array(250001).fill(0))))).toEqual({
    error: "large",
  })
})
test("exports all rows and removes stale results when replaced", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File) {
        this.onmessage(new MessageEvent("message", { data: await convert(f) }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText(m.sampleArticle)
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  load(history(Array(12).fill(visit)))
  await screen.findByText("12")
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("chrome-history.csv")
  expect((await blob.text()).trim().split("\r\n")).toHaveLength(13)
  expect(screen.getAllByText("—")).toHaveLength(10)
  load("[]")
  expect(screen.queryByText(m.download)).toBeNull()
  await screen.findByText(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
})
test("reports an unavailable worker", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})
test("writes one header and protects the first row after each batch", async () => {
  const records = Array.from({ length: 2001 }, (_, i) => ({
    ...visit,
    time_usec: i,
    title: "=" + i,
  }))
  const result = await convert(file(history(records)))
  if ("error" in result) throw Error(result.error)
  const lines = (await result.file.text()).trim().split("\r\n")
  expect(result.total).toBe(2001)
  expect(lines).toHaveLength(2002)
  expect(lines.filter((line) => line.startsWith("visited_utc,"))).toHaveLength(
    1
  )
  for (const i of [0, 999, 1000, 1999, 2000])
    expect(lines[i + 1]).toContain(`,"'=${i}",${visit.url},,${i}`)
})
