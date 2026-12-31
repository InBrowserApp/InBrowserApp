import { afterEach, test, vi, expect } from "vitest"
import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react"
import { parse, opml, feed, type Result } from "./core/subscriptions"
import { example } from "./example"
import Client from "./client"
import m from "./messages/en.json"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const id = "UC_x5XG1OV2P6uZZ5FSM9Ttw"
const other = "UCLA_DiR1FfKNvjuUpBHmylQ"
test("handles translated headings, quoted CSV, duplicate IDs and blank titles", () => {
  const result = parse(
    [
      "\uFEFF識別碼,網址,標題",
      id + ',https://invalid.example,"A, ""B"" & <x>\nC"',
      id + ",,repeat",
      "bad,,skip",
      other + ",,\u200b",
    ].join("\n")
  )
  if (typeof result === "string") throw Error(result)
  expect(result).toEqual({
    duplicates: 1,
    skipped: 1,
    channels: [
      { id, title: 'A, "B" & <x> C' },
      { id: other, title: other },
    ],
  })
  const xml = opml(result.channels)
  expect(xml).not.toContain("invalid.example")
  expect(xml).toContain("&amp;")
  expect(xml).toContain("&lt;x")
  expect(xml).toContain(feed(result.channels[0]!))
})
test("accepts the first channel without headings and rejects malformed and excessive files", () => {
  expect(parse(id + ",,First")).toMatchObject({
    channels: [{ id, title: "First" }],
  })
  expect(parse("id,url,title\ninvalid,,")).toBe("empty")
  expect(parse("not csv")).toBe("invalid")
  expect(parse('id,url,name\n"abc,,name')).toBe("invalid")
  expect(parse((id + ",,x\n").repeat(20001))).toBe("limit")
})
test("selects matches across pages without changing unrelated channels or reusing previous files", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File) {
        this.onmessage(
          new MessageEvent("message", { data: parse(await f.text()) })
        )
      }
      terminate() {}
    }
  )
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { container } = render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const click = (name: string) => fireEvent.click(button(name))
  click(m.example)
  await screen.findByText("NASA")
  expect(screen.getAllByRole("checkbox")).toHaveLength(4)
  const search = (s: string) =>
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: s } })
  search(id)
  expect(screen.getAllByRole("checkbox")).toHaveLength(1)
  search("")
  click(m.deselect)
  search("nasa")
  click(m.select)
  search("nobody")
  screen.getByText(m.none)
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      "https://www.youtube.com/feeds/videos.xml?channel_id=" + other
    )
  )
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toMatch(/\.opml$/)
  expect(await blob.text()).not.toContain(id)
  search("")
  fireEvent.click(screen.getAllByRole("checkbox")[0]!)
  expect((button(m.download) as HTMLButtonElement).disabled).toBe(true)
  const load = (text: string) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([text], "subscriptions.csv")] },
    })
  load(
    example +
      "\nbad,,row\n" +
      Array.from(
        { length: 60 },
        (_, i) => "UC" + String(i).padStart(22, "0") + ",,Name" + i
      ).join("\n")
  )
  await screen.findByText(/Show more/)
  fireEvent.click(screen.getByText(/Show more/))
  expect(screen.getAllByRole("checkbox")).toHaveLength(64)
  expect(document.activeElement).toBe(screen.getAllByRole("checkbox")[50])
  click(m.clear)
  expect(screen.queryByText(m.download)).toBeNull()
  load("broken")
  await screen.findByText(m.invalid)
  click(m.clear)
  expect(document.activeElement?.textContent).toContain(m.chooseFile)
})
test("allows clearing an error if the worker cannot start", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
})
