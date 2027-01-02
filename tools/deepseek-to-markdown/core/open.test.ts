// @vitest-environment node
import { expect, it, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import * as archive from "@workspace/archive/zip"
import { openFiles } from "./open"

const labels = { user: "You", untitled: "Untitled" }
const ask = {
  id: 1,
  parent_id: null,
  role: "USER",
  fragments: [{ type: "REQUEST", content: "Question" }],
}
const reply = {
  id: 2,
  parent_id: "1",
  role: "ASSISTANT",
  fragments: [
    { type: "THINK", content: "Private" },
    { type: "RESPONSE", content: "Answer" },
    { type: "TOOL_SEARCH", content: "Search" },
    { type: "FILE", content: "Attachment" },
  ],
}
const chat = {
  title: "Trip/Plan",
  current_message_id: "2",
  messages: [
    reply,
    ask,
    { ...reply, id: 3, fragments: [{ type: "RESPONSE", content: "Other" }] },
  ],
}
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
it("checks the size of both loose JSON and ZIP entries before reading", async () => {
  expect(await openFiles([], labels)).toBe("invalid")
  expect(await openFiles([new File([], "notes.md")], labels)).toBe("invalid")
  const over = 64 * 1024 * 1024 + 1
  const input = file([])
  Object.defineProperty(input, "size", { value: over })
  expect(await openFiles([input], labels)).toBe("large")

  const packed = await zip({ "conversations.json": [chat] })
  const handle = await archive.openZipArchive(packed)
  const readEntry = vi.fn(handle.readEntry)
  const open = vi.spyOn(archive, "openZipArchive").mockResolvedValueOnce({
    ...handle,
    entries: handle.entries.map((entry) => ({ ...entry, size: over })),
    readEntry,
  })
  try {
    expect(await openFiles([packed], labels)).toBe("large")
    expect(readEntry).not.toHaveBeenCalled()
  } finally {
    open.mockRestore()
  }
})

it("ignores macOS metadata and uploaded files when locating conversations", async () => {
  const archive = await zip({
    "__MACOSX/conversations.json": [chat],
    "files/conversations.json": [chat],
  })
  expect(await openFiles([archive], labels)).toBe("missing")
})

it("reports errors without returning the original private data from the worker", async () => {
  const job = { postMessage: vi.fn(), onmessage: async (_event: unknown) => {} }
  vi.stubGlobal("self", job)
  try {
    await import("../worker")
    const send = (input: File) =>
      job.onmessage({ data: { files: [input], labels } })
    await send(new File(["secret"], "broken.json"))
    expect(job.postMessage).toHaveBeenCalledWith("invalid")
    await send(file([chat]))
    expect(job.postMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({ skipped: 0 })
    )
  } finally {
    vi.unstubAllGlobals()
  }
})

it("rejects corrupted ZIP data even when the conversation JSON still parses", async () => {
  const packed = await zip({ "conversations.json": [chat] })
  const bytes = new Uint8Array(await packed.arrayBuffer())
  const offset = new TextDecoder("latin1").decode(bytes).indexOf("Question")
  expect(offset).toBeGreaterThan(0)
  bytes[offset] = "X".charCodeAt(0)
  await expect(
    openFiles([new File([bytes], "export.zip")], labels)
  ).rejects.toThrow("Invalid CRC32")
})
it("reads selected replies in order without exporting tools, files or alternatives", async () => {
  const batch = await openFiles(
    [
      await zip({
        "export/chat_sessions/one.json": chat,
        "export/chat_sessions/two.json": chat,
        "export/chat_sessions/one_files/x.json": chat,
        "export/chat_session_index.json": [],
      }),
    ],
    labels
  )
  if (typeof batch === "string") throw Error(batch)
  expect(batch.notes.map((n) => n.file.name)).toEqual([
    "0001-Trip-Plan.md",
    "0002-Trip-Plan.md",
  ])
  expect(await batch.notes[0]!.file.text()).toBe(
    "# Trip/Plan\n\n## You\n\nQuestion\n\n## DeepSeek\n\nAnswer\n"
  )
})
it("keeps a single path from classic fragments or a selected classic text branch", async () => {
  const mapping = {
    root: { parent: null, message: null },
    a: { parent: "root", message: { fragments: ask.fragments } },
    b: {
      parent: "a",
      message: { fragments: [{ type: "TEMPLATE_RESPONSE", content: "Busy" }] },
    },
  }
  const classic = {
    mapping: {
      root: mapping.root,
      user: {
        parent: "root",
        message: { author: { role: "user" }, content: "Hello" },
      },
      answer: {
        parent: "user",
        message: {
          author: { role: "assistant" },
          content: { parts: ["Visible"] },
          reasoning_content: "Private",
        },
      },
    },
    current_node: "answer",
  }
  const batch = await openFiles([file([{ mapping }, null, classic])], labels)
  if (typeof batch === "string") throw Error(batch)
  expect(batch.skipped).toBe(1)
  expect(await batch.notes[0]!.file.text()).toBe(
    "# Untitled\n\n## You\n\nQuestion\n\n## DeepSeek\n\nBusy\n"
  )
  expect(await batch.notes[1]!.file.text()).toBe(
    "# Untitled\n\n## You\n\nHello\n\n## DeepSeek\n\nVisible\n"
  )
})
it("skips ambiguous, cyclic, broken, empty and unrelated sessions", async () => {
  const bad = [
    null,
    {},
    { mapping: { a: null } },
    {
      mapping: {
        root: {
          parent: null,
          message: {
            author: { role: "user" },
            content: { parts: ["ChatGPT"] },
          },
        },
      },
    },
    { ...chat, current_message_id: null },
    { ...chat, current_message_id: 0 },
    { messages: [ask, null] },
    { messages: [ask, ask] },
    { messages: [{ ...ask, parent_id: 1 }] },
    { messages: [{ ...ask, parent_id: 5 }] },
    { messages: [{ ...ask, parent_id: undefined }] },
    { messages: [ask, { ...reply, parent_id: 2 }] },
    { ...chat, messages: [ask, { ...reply, parent_id: 2 }] },
    {
      messages: [
        {
          ...ask,
          fragments: [
            null,
            { type: "THINK", content: "Private" },
            { type: "REQUEST", content: " " },
          ],
        },
      ],
    },
    { messages: [{ ...ask, role: "system" }] },
    {
      messages: [
        { ...ask, metadata: { is_visually_hidden_from_conversation: true } },
      ],
    },
  ]
  expect(await openFiles([file(bad)], labels)).toBe("empty")
  expect(
    await openFiles([file([...bad, { messages: [ask, reply] }])], labels)
  ).toMatchObject({ skipped: bad.length })
})
it("rejects conflicting exports and excessive conversation counts", async () => {
  expect(await openFiles([file(Array(10001).fill(null))], labels)).toBe("large")
  for (const name of [
    "backup/conversations.json",
    "Conversations.json",
    "chat_sessions/a.json",
  ]) {
    expect(
      await openFiles(
        [await zip({ "conversations.json": [], [name]: chat })],
        labels
      )
    ).toBe("invalid")
  }
})
it("keeps visible model-tagged content and ignores missing roles and attachment-only turns", async () => {
  const mapping = {
    a: {
      parent: null,
      message: { model: "deepseek-chat", content: "Unattributed" },
    },
    b: {
      parent: "a",
      message: { role: "USER", content: { parts: ["Visible", null] } },
    },
    c: { parent: "b", message: { role: "ASSISTANT", content: { files: [] } } },
  }
  const result = await openFiles([file({ mapping })], labels)
  if (typeof result === "string") throw Error(result)
  expect(await result.notes[0]!.file.text()).toBe(
    "# Untitled\n\n## You\n\nVisible\n"
  )
})
it("rejects over 10000 session files before extraction", async () => {
  const packed = await zip({ "chat_sessions/demo.json": chat })
  const handle = await archive.openZipArchive(packed)
  const readEntry = vi.fn(handle.readEntry)
  const open = vi.spyOn(archive, "openZipArchive").mockResolvedValueOnce({
    ...handle,
    entries: Array(10001).fill(handle.entries.find((e) => e.kind === "file")),
    readEntry,
  })
  try {
    expect(await openFiles([packed], labels)).toBe("large")
    expect(readEntry).not.toHaveBeenCalled()
  } finally {
    open.mockRestore()
  }
})
it("preserves split code fences and whitespace with one heading per turn", async () => {
  const fragments = ["~~~js", "\n", "  abc()\n~~~"].map((content) => ({
    type: "RESPONSE",
    content,
  }))
  const data = await openFiles(
    [file({ messages: [ask, { ...reply, fragments }] })],
    labels
  )
  if (typeof data === "string") throw Error(data)
  expect(await data.notes[0]!.file.text()).toBe(
    "# Untitled\n\n## You\n\nQuestion\n\n## DeepSeek\n\n~~~js\n  abc()\n~~~\n"
  )
})
it("recognizes a classic archive from a sibling without exporting it or coercing roles", async () => {
  const mapping = {
    root: { parent: null, message: null },
    a: { parent: "root", message: { role: "assistant", content: "Answer" } },
    b: {
      parent: "root",
      message: {
        role: "assistant",
        reasoning_content: "Private",
        content: "Other",
      },
    },
  }
  const malformed = (role: unknown) => ({ messages: [{ ...ask, role }] })
  const data = await openFiles(
    [
      file([
        malformed(["user"]),
        malformed({ toString: "x" }),
        { mapping, current_node: "a" },
      ]),
    ],
    labels
  )
  if (typeof data === "string") throw Error(data)
  expect(data.skipped).toBe(2)
  expect(await data.notes[0]!.file.text()).toBe(
    "# Untitled\n\n## DeepSeek\n\nAnswer\n"
  )
})
it("bounds dense JSON before materializing the object tree", async () => {
  expect(
    await openFiles(
      [new File(["[" + "{},".repeat(500000) + "{}]"], "data.json")],
      labels
    )
  ).toBe("large")
})
