import { render, screen, fireEvent, cleanup } from "@testing-library/react"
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
const file = (s: string) => new File([s], "result.json")

const msg = {
  id: 1,
  date: "2025-03-01T18:00:00",
  type: "message",
  from: "Em",
  from_id: "user45",
  text: 'Hello, "there"',
}
const request = (data: unknown, index?: number) => ({
  file: file(JSON.stringify(data)),
  index,
})
async function rows(data: unknown, index?: number) {
  const res = await convert(request(data, index))
  if ("error" in res) throw Error(res.error)
  return res
}
test("joins rich text and retains media, original times, service actors and replies", async () => {
  const res = await rows({
    id: 35,
    name: "Room",
    type: "private_group",
    messages: [
      {
        ...msg,
        text: [
          msg.text,
          "\n",
          { type: "text_link", text: "Go", href: "secret" },
        ],
        reply_to_message_id: 3,
        reply_to_peer_id: "channel42",
      },
      {
        id: "2",
        date: "yesterday",
        type: "service",
        actor: "Jo",
        actor_id: "user2",
        action: "pin_message",
      },
      { ...msg, text: "", photo: "photos/1.jpg" },
      {
        ...msg,
        text: undefined,
        text_entities: [{ text: "caption" }],
        file: "files/a.txt",
        file_name: "a.txt",
      },
    ],
  })
  expect(res.preview).toEqual([
    [msg.date, "Em", msg.text + "\nGo"],
    ["yesterday", "Jo", "pin_message"],
    [msg.date, "Em", "photos/1.jpg"],
    [msg.date, "Em", "caption"],
  ])
  const csv = await res.file.text()
  expect(csv).toContain(
    '35,Room,private_group,1,message,2025-03-01T18:00:00,,Em,user45,"Hello, ""there""\nGo",,3,channel42'
  )
  expect(csv).toContain("Jo,user2,,pin_message")
  expect(csv).toContain("files/a.txt,a.txt")
  expect(csv).not.toContain("secret")
})
test("uses the first populated chat and keeps same-name chats and contacts isolated", async () => {
  const data = {
    contacts: { list: ["hidden"] },
    chats: {
      list: [
        null,
        { type: "saved_messages", messages: [] },
        {
          name: "Room",
          id: 1,
          messages: [
            msg,
            null,
            {},
            { ...msg, date: " " },
            { ...msg, type: "other" },
          ],
        },
      ],
    },
    left_chats: {
      list: [
        { name: "Room", id: 2, messages: [{ ...msg, text: "other chat" }] },
      ],
    },
  }
  const res = await rows(data)
  expect(res.selection?.index).toBe(1)
  expect(res.skipped).toBe(4)
  expect(res.selection?.chats).toEqual([
    "1 · saved_messages",
    "2 · Room · 1",
    "3 · Room · 2",
  ])
  expect(await res.file.text()).not.toMatch(/hidden|other chat/)
  expect((await rows(data, 2)).preview[0]![2]).toBe("other chat")
  expect(await convert(request(data, 0))).toMatchObject({
    error: "empty",
    selection: { chats: res.selection?.chats },
  })
})
test("bounds previews and guards formulas across batches", async () => {
  const text = "x".repeat(510) + "🙂end"
  const res = await rows({
    name: "@chat",
    messages: Array.from({ length: 2001 }, (_, i) => ({
      ...msg,
      text: i === 1 ? text : "=test;@x",
    })),
  })
  expect(res.preview).toHaveLength(10)
  expect(res.preview[1]![2]).toBe("x".repeat(510) + "…")
  const lines = (await res.file.text()).trim().split("\r\n")
  expect(lines).toHaveLength(2002)
  expect(lines[2]).toContain(text)
  for (const i of [1, 1000, 2000, 2001]) {
    expect(lines[i]).toContain("'=test;'@x")
    expect(lines[i]).toContain("'@chat")
  }
})
test("rejects invalid files and limits both input and expanded output", async () => {
  for (const data of [null, {}, []])
    expect(await convert(request(data))).toEqual({ error: "empty" })
  expect(await convert({ file: file("{") })).toMatchObject({ error: "error" })
  expect(await convert({ file: { size: 68e6 } as File })).toEqual({
    error: "large",
  })
  vi.stubGlobal(
    "Blob",
    class {
      size = 67108864
    }
  )
  expect(await convert(request({ messages: [msg] }))).toMatchObject({
    error: "large",
  })
})
test("exports all rows and removes stale results when replaced", async () => {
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
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } })
  await screen.findByText("🍞 🥛 🍎")
  load(
    JSON.stringify({
      messages: Array(12).fill({ ...msg, from: null, text: "ok" }),
    })
  )
  await screen.findByText("12")
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("telegram-chat.csv")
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
  const data = await rows({ messages: Array(999).fill(msg) })
  expect((await data.file.text()).trim().split("\r\n")).toHaveLength(1000)
})
test("worker delivers the CSV or reports failed delivery", async () => {
  const postMessage = vi.fn()
  const worker = {
    postMessage,
    onmessage: undefined as unknown as (e: { data: Request }) => Promise<void>,
  }
  vi.stubGlobal("self", worker)
  await import("./convert.worker")
  const data = request({ messages: [msg] })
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

test("preserves nested Telegram blocks, captions and service references without link targets", async () => {
  const plain = { type: "plain", text: "there" }
  const rich_message = {
    blocks: [
      {
        type: "paragraph",
        text: {
          type: "concat",
          text: [
            { type: "plain", text: "Hi " },
            { type: "url", href: "secret", text: plain },
          ],
        },
      },
      { type: "list", items: [{ text: plain }] },
      { type: "photo", caption: { text: plain, credit: { text: "Sam" } } },
    ],
  }
  const res = await rows({
    messages: [
      { ...msg, text: undefined, rich_message },
      ...["", []].map((text) => ({ ...msg, text, text_entities: [plain] })),
      ...["message_id", "game_message_id", "invoice_message_id"].map(
        (key, i) => ({
          id: i + 11,
          date: "today",
          type: "service",
          [key]: i + 1,
        })
      ),
    ],
  })
  expect(res.preview.slice(0, 3).map((row) => row[2])).toEqual([
    "Hi there\nthere\nthere\nSam",
    "there",
    "there",
  ])
  const csv = await res.file.text()
  expect(csv).not.toContain("secret")
  for (let i = 1; i <= 3; i++)
    expect(csv).toContain("," + (10 + i) + ",service,today,,,,,," + i + ",")
})
test("bounds chat options and nested formatting", async () => {
  const many = Array(10001).fill({ messages: [] })
  expect(await convert(request({ chats: { list: many } }))).toEqual({
    error: "large",
  })
  let text: unknown = "x"
  for (let i = 0; i < 100; i++) text = { text }
  expect(
    await convert(request({ messages: [{ ...msg, text }] }))
  ).toMatchObject({ error: "large" })
})
