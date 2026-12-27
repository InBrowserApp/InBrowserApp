import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/har"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "export.har")
const har = (...entries: unknown[]) => JSON.stringify({ log: { entries } })
const request = { method: "GET", url: "https://example.org/catalog" }
test("exports request metadata and timings in order without payloads or URL secrets", async () => {
  const entry = {
    request: {
      ...request,
      url: "https://user:secret@example.org:8443/a,b?q=secret#secret",
      headers: [{ value: "secret" }],
      postData: { text: "secret" },
    },
    startedDateTime: "2026-01-01T12:00:00Z",
    time: 850.25,
    response: {
      status: 302,
      cookies: [{ value: "secret" }],
      bodySize: 20,
      _transferSize: 89,
      content: { size: 40, mimeType: "text/html", text: "secret" },
    },
    timings: {
      blocked: 0,
      dns: -1,
      connect: 120,
      ssl: 85,
      send: 0.25,
      wait: 700,
      receive: 30,
    },
  }
  const result = await convert(
    file(
      "\ufeff" +
        har(entry, entry, { request, response: { status: 0 }, time: -1 })
    )
  )
  if ("error" in result) throw Error(result.error)
  const csv = await result.file.text()
  expect(csv).not.toContain("secret")
  const row =
    '2026-01-01T12:00:00Z,GET,example.org:8443,"/a,b",302,850.25,text/html,89,20,40,0,,120,85,0.25,700,30'
  expect(csv.split("\r\n").slice(1, 3)).toEqual(["1," + row, "2," + row])
  expect(result.preview[2]).toEqual(["GET", "example.org/catalog", "0", ""])
})
test("blanks unsupported addresses, guards formulas and limits only the preview", async () => {
  const path = "/a".repeat(400)
  const result = await convert(
    file(
      har(
        { request: { method: "=1+2", url: "data:text/plain,secret" } },
        { request: { ...request, url: "secret" } },
        { request: { ...request, url: request.url + path } }
      )
    )
  )
  if ("error" in result) throw Error(result.error)
  const csv = await result.file.text()
  expect(csv).not.toContain("secret")
  expect(csv).toContain("'=1+2")
  expect(csv).toContain(path)
  expect(result.preview[2]?.[1]).toHaveLength(512)
})
test("rejects incomplete records without a partial export and enforces limits", async () => {
  for (const invalid of [
    "{",
    "{}",
    har(null),
    har({ request }, { request: { ...request, method: " " } }),
    har({ request: { method: "GET" } }),
    har({ request: { ...request, url: " " } }),
  ])
    expect(await convert(file(invalid))).toEqual({ error: "invalid" })
  expect(await convert(file(har()))).toEqual({ error: "empty" })
  expect(await convert(file(har(...Array(20001).fill(null))))).toEqual({
    error: "large",
  })
  expect(
    await convert(new File([new Uint8Array(20971521)], "big.har"))
  ).toEqual({ error: "large" })
  expect(await convert(new File([new Uint8Array([255])], "bad.har"))).toEqual({
    error: "error",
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
  await screen.findByText("example.org/catalog")
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  load(har(...Array(12).fill({ request })))
  await screen.findByText("12")
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("requests.csv")
  expect((await blob.text()).trim().split("\r\n")).toHaveLength(13)
  load(har({ request }))
  await screen.findByText("1")
  expect(screen.getAllByText("—")).toHaveLength(2)
  load("bad")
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
