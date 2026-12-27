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
const file = (s: string) => new File([s], "watch-history.json")
const history = JSON.stringify
const visit = {
  time: "2023-11-19T08:09:10.652Z",
  titleUrl: "https://music.youtube.com/watch?v=Example0001",
  title: "Watched A, B",
}
async function rows(s: string) {
  const data = await convert(file(s))
  if ("error" in data) throw Error(data.error)
  return data
}
test("retains repeat plays, activity text, subtitles and raw times", async () => {
  const data = await rows(
    history([
      visit,
      {
        ...visit,
        subtitles: [{ name: "Artist", url: "https://www.youtube.com/@artist" }],
      },
      null,
      {},
      { titleUrl: "https://youtube.com/results?search_query=x" },
    ])
  )
  expect(data.total).toBe(2)
  expect(data.skipped).toBe(3)
  expect(data.preview[0]).toEqual([visit.time, visit.title, ""])
  expect(await data.file.text()).toBe(
    "\uFEFFwatched_at,video,channel,video_id,video_url,channel_url\r\n" +
      visit.time +
      ',"Watched A, B",,Example0001,' +
      visit.titleUrl +
      ",\r\n" +
      visit.time +
      ',"Watched A, B",Artist,Example0001,' +
      visit.titleUrl +
      ",https://www.youtube.com/@artist\r\n"
  )
})
test("recognizes YouTube links without trusting lookalike hosts", async () => {
  const data = await rows(
    history(
      [
        "https://youtu.be/Example0001?t=2",
        "https://www.youtube.com/shorts/Example0002",
        "https://m.youtube.com/live/Example0003/",
        "https://youtube.com/embed/Example0004",
        "https://youtube.com.evil.org/watch?v=Example0005",
        "https://user@youtube.com/watch?v=Example0006",
        "https://youtube.com/watch?v=no",
        "ftp://youtube.com/watch?v=Example0007",
      ].map((titleUrl) => ({ titleUrl }))
    )
  )
  expect(data.total).toBe(4)
  expect(data.skipped).toBe(4)
})
test("decodes multilingual HTML cards without executing markup or exporting metadata", async () => {
  const data =
    await rows(`<!doctype html><html><!-- generated -->\x00<style>div{}</style><div class="outer-cell">
 <div class="mdl-cell content-cell mdl-typography--body-1">視聴 <a href="https://www.youtube.com/watch?v=Example0001&amp;t=22">A &amp; <b>B</b></a><br><a href="https://www.youtube.com/@news">音楽</a><br>2025年1月1日 20:10 JST</div>
 <div class="content-cell mdl-typography--text-right">ignore</div><div class="content-cell mdl-typography--caption">Private details</div>
 <div class="content-cell">Watched a deleted video<br>Monday</div>
 <div class="content-cell"><div>Watched <a href="https://youtu.be/Example0002">Cat<script>alert(1)</script> video</a><br/>Apr 3, 2026</div></div>
 <div class="content-cell"></div></div></html>`)
  expect(data.preview).toEqual([
    ["2025年1月1日 20:10 JST", "A & B", "音楽"],
    ["Apr 3, 2026", "Cat video", ""],
  ])
  expect(data.skipped).toBe(1)
  expect(await data.file.text()).toContain("Example0001&t=22")
})
test("handles missing times, skips nonvideo entries and detects truncated cards", async () => {
  const data = await rows(
    `<div class="content-cell"><a href="https://youtu.be/Example0001">One</a><br><a>Two</a></div><div class="content-cell"><a href="https://youtu.be/Example0002">Three</a></div>`
  )
  expect(data.preview).toEqual([
    ["", "One", "Two"],
    ["", "Three", ""],
  ])
  expect(await convert(file('<div class="content-cell">Watched'))).toEqual({
    error: "error",
  })
})
test("keeps unlinked channels and times through blank lines and guards hyphen IDs", async () => {
  const data = await rows(
    '<div class="content-cell"><br><a href="https://youtu.be/-1234567890">Film</a><br>Channel<br><br>Yesterday<br>  </div>'
  )
  expect(data.preview).toEqual([["Yesterday", "Film", "Channel"]])
  expect(await data.file.text()).toContain(
    'Yesterday,Film,Channel,"\'-1234567890",https://youtu.be/-1234567890,\r\n'
  )
})
test("keeps channel annotations out of names and timestamps and counts unlinked titles", async () => {
  const card =
    '<div class="content-cell"><a href="https://youtu.be/Example0001">Film</a><br><a href="https://youtube.com/@studio">Studio</a> (verified)'
  const data = await rows(
    card +
      "<br>Sunday</div>" +
      card +
      '</div><div class="content-cell"><a>Unavailable</a></div>'
  )
  expect(data.skipped).toBe(1)
  expect(data.preview).toEqual([
    ["Sunday", "Film", "Studio"],
    ["", "Film", "Studio"],
  ])
  expect(await data.file.text()).not.toContain("verified")
})
test("bounds the preview and protects every CSV batch from formulas", async () => {
  const title = "a".repeat(510) + "🙂end"
  const data = await rows(
    history(
      Array.from({ length: 2001 }, (_, i) => ({
        ...visit,
        title: i === 1 ? title : "=" + i + ";@test",
      }))
    )
  )
  expect(data.preview).toHaveLength(10)
  expect(data.preview[1]![1]).toBe("a".repeat(510) + "…")
  const lines = (await data.file.text()).trim().split("\r\n")
  expect(lines).toHaveLength(2002)
  expect(lines[2]).toContain(title)
  for (const i of [0, 999, 1000, 1999, 2000])
    expect(lines[i + 1]).toContain("'=" + i + ";'@test")
})
test("rejects unsupported exports and enforces limits", async () => {
  for (const s of ["[]", "{}", "<html></html>"])
    expect(await convert(file(s))).toEqual({ error: "empty" })
  expect(await convert(file("{"))).toEqual({ error: "error" })
  expect(await convert({ size: 68e6 } as File)).toEqual({ error: "large" })
  expect(await convert(file(history(Array(250001).fill(null))))).toEqual({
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
  await screen.findByText(m.sampleTwo)
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  load(history(Array(12).fill(visit)))
  await screen.findByText("12")
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("youtube-watch-history.csv")
  expect((await blob.text()).trim().split("\r\n")).toHaveLength(13)
  expect(screen.getAllByText("—")).toHaveLength(10)
  load("[]")
  expect(screen.queryByText(m.download)).toBeNull()
  await screen.findByText(m.empty)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
})
test("reports an unavailable worker", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})
test("does not add a blank row at an exact batch boundary", async () => {
  const data = await rows(history(Array(999).fill(visit)))
  expect((await data.file.text()).trim().split("\r\n")).toHaveLength(1000)
})
test("worker delivers the CSV or reports failed delivery", async () => {
  const postMessage = vi.fn()
  const worker = {
    postMessage,
    onmessage: undefined as unknown as (e: { data: File }) => Promise<void>,
  }
  vi.stubGlobal("self", worker)
  await import("./convert.worker")
  const data = file(history([visit]))
  await worker.onmessage({ data })
  expect(postMessage).toHaveBeenCalledWith(
    expect.objectContaining({ total: 1 })
  )
  postMessage.mockImplementationOnce(() => {
    throw Error("Cannot clone")
  })
  await worker.onmessage({ data })
  expect(postMessage).toHaveBeenLastCalledWith({ error: "error" })
})
