// @vitest-environment node
import { expect, it, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { openFiles } from "./open"
import { conversations, transcript, note } from "./transcript"

const labels = { user: "You", untitled: "Untitled" }
function message(text: string, role = "assistant") {
  return { author: { role }, content: { content_type: "text", parts: [text] } }
}
const root = { parent: null, message: null }
const user = { parent: "root", message: message("Question", "user") }
const answer = { parent: "user", message: message("Answer") }
const example = { title: "Test", mapping: { answer, root, user } }
const file = (v: unknown) => new File([JSON.stringify(v)], "conversations.json")
async function zip(items: Record<string, unknown>) {
  const blob = await createZip(
    Object.entries(items).map(([path, v]) => ({ path, file: file(v) })),
    0,
    new AbortController().signal,
    () => {}
  )
  return new File([blob], "history.zip")
}
it("uses only the selected branch, walking backwards without children", () => {
  const mapping = {
    ...example.mapping,
    other: { ...answer, message: message("Old") },
  }
  for (const current_node of [null, "missing"])
    expect(transcript({ mapping, current_node }, labels)).toBeUndefined()
  const chat = { title: "Test\n  Title", mapping, current_node: "answer" }
  expect(transcript(chat, labels)).toEqual({
    title: "Test Title",
    text: "# Test Title\n\n## You\n\nQuestion\n\n## ChatGPT\n\nAnswer\n",
  })
  expect(
    transcript({ ...example, current_node: "missing" }, labels)?.text
  ).toContain("Answer")
})
it("omits context, hidden text, tool exchanges, and nontext parts", () => {
  const data = message("PRIVATE")
  for (const extra of [
    { metadata: { is_visually_hidden_from_conversation: true } },
    { metadata: { is_thinking_preamble_message: true } },
    { metadata: { user_context_message_data: {} } },
    { recipient: "tools" },
    { channel: "analysis" },
    { author: { role: "tool" } },
    { content: { content_type: "user_editable_context", parts: ["PRIVATE"] } },
    {
      content: {
        content_type: "multimodal_text",
        parts: [{ content_type: "image_asset_pointer" }, "   "],
      },
    },
    { content: { content_type: "text", parts: 0 } },
    { author: null },
    { content: null },
  ]) {
    expect(
      transcript(
        {
          mapping: {
            root,
            user,
            answer: { ...answer, message: { ...data, ...extra } },
          },
        },
        labels
      )?.text
    ).toBe("# Untitled\n\n## You\n\nQuestion\n")
  }
  const content = {
    content_type: "multimodal_text",
    parts: [
      "  Code",
      { content_type: "image_asset_pointer", text: "PRIVATE" },
      { content_type: "text", text: " here" },
    ],
  }
  expect(
    transcript(
      {
        mapping: {
          root,
          user,
          answer: { ...answer, message: { ...data, content } },
        },
      },
      labels
    )?.text
  ).toContain("  Code here")
})
it("rejects broken ancestry, disconnected cycles and non-chat data", () => {
  for (const mapping of [
    { root },
    { a: null },
    { a: { parent: "a" } },
    { user },
    { user, root, a: { parent: "a" } },
    { user: { ...user, parent: 5 } },
    { user: { ...user, parent: "constructor" } },
  ]) {
    expect(transcript({ mapping }, labels)).toBeUndefined()
  }
  expect(
    transcript({ mapping: { a: { parent: "a" } }, current_node: "a" }, labels)
  ).toBeUndefined()
  expect(
    transcript(
      {
        mapping: { root, user, answer: { message: answer.message } },
        current_node: "answer",
      },
      labels
    )
  ).toBeUndefined()
  expect(conversations(null)).toEqual([])
  expect(conversations({})).toEqual([])
  expect(conversations(example)).toEqual([example])
  expect(conversations({ conversations: [example] })).toEqual([example])
  expect(
    note({ ...example, title: "../Folder:y?\u202e" }, labels, 7)?.file.name
  ).toBe("0007-..-Folder-y--.md")
})
it("reads numbered shards, reports skipped rows, and leaves unrelated ZIP entries alone", async () => {
  const input = await zip({
    "chat.html": example,
    "__MACOSX/conversations.json": [example],
    "data/conversations-001.json": [example, null],
    "data/conversations-000.json": example,
  })
  const batch = await openFiles([input], labels)
  if (typeof batch === "string") throw Error(batch)
  expect(batch.skipped).toBe(1)
  expect(batch.notes.map((n) => n.file.name)).toEqual([
    "0001-Test.md",
    "0002-Test.md",
  ])
  expect(await batch.notes[0]!.file.text()).toContain("Answer")
  expect(await openFiles([await zip({ "user.json": example })], labels)).toBe(
    "missing"
  )
  expect(await openFiles([file([])], labels)).toBe("empty")
  expect(await openFiles([input, file(example)], labels)).toBe("invalid")
})
it("limits individual files and total conversations including skipped rows", async () => {
  const over = file([])
  Object.defineProperty(over, "size", { value: 64 * 1024 * 1024 + 1 })
  expect(await openFiles([over], labels)).toBe("large")
  const entries = Array(10000).fill(null)
  expect(await openFiles([file(entries), file(example)], labels)).toBe("large")
  expect(
    await openFiles(
      [await zip({ "conversations.json": [...entries, null] })],
      labels
    )
  ).toBe("large")
})
it("reports malformed imports without leaking private input through errors", async () => {
  const job = { postMessage: vi.fn(), onmessage: async (_event: unknown) => {} }
  vi.stubGlobal("self", job)
  try {
    await import("../worker")
    const send = (input: File) =>
      job.onmessage({ data: { files: [input], labels } })
    await send(new File(["secret"], "broken.json"))
    expect(job.postMessage).toHaveBeenCalledWith("invalid")
    await send(file([example]))
    expect(job.postMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({ skipped: 0 })
    )
  } finally {
    vi.unstubAllGlobals()
  }
})

it("prefers top-level data and does not combine different nested exports", async () => {
  const nested = {
    "files/conversations.json": { ...example, title: "Attachment" },
  }
  const input = await zip({ ...nested, "conversations.json": example })
  const result = await openFiles([input], labels)
  expect(result).toMatchObject({ notes: [{ title: "Test" }], skipped: 0 })
  const ambiguous = await zip({
    ...nested,
    "old/conversations-000.json": example,
  })
  expect(await openFiles([ambiguous], labels)).toBe("invalid")
})
