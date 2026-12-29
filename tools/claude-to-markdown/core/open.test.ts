// @vitest-environment node
import { expect, it, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import * as archive from "@workspace/archive/zip"
import { openFiles } from "./open"

const labels = { user: "You", untitled: "Untitled" }
const chat = {
  name: "Trip/Plan",
  chat_messages: [
    { sender: "human", text: "Question" },
    {
      sender: "assistant",
      text: "Duplicate",
      content: [
        { type: "thinking", text: "Hidden" },
        { type: "text", text: "Answer" },
        { type: "tool_result", text: "Secret" },
        { type: "text", text: "    code\n    123" },
      ],
    },
    { sender: "assistant", text: "Hidden", content: [{ type: "tool_use" }] },
    { sender: "tool", text: "Tool" },
    null,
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
it("keeps visible text once, in export order, with unique safe filenames", async () => {
  const data = await openFiles(
    [file([chat, null, chat, { ...chat, name: null }])],
    labels
  )
  if (typeof data === "string") throw Error(data)
  expect(data.skipped).toBe(1)
  expect(data.notes.map((n) => n.file.name)).toEqual([
    "0001-Trip-Plan.md",
    "0002-Trip-Plan.md",
    "0003-Untitled.md",
  ])
  expect(await data.notes[0]!.file.text()).toBe(
    "# Trip/Plan\n\n## You\n\nQuestion\n\n## Claude\n\nAnswer\n\n    code\n    123\n"
  )
})
it("prefers the export root and rejects ambiguous conversation files", async () => {
  const nested = { "backup/conversations.json": [chat] }
  expect(await openFiles([await zip(nested)], labels)).toMatchObject({
    skipped: 0,
  })
  expect(
    await openFiles(
      [await zip({ ...nested, "conversations.json": [] })],
      labels
    )
  ).toBe("empty")
  expect(
    await openFiles(
      [await zip({ ...nested, "extra/conversations.json": [] })],
      labels
    )
  ).toBe("invalid")
  expect(
    await openFiles(
      [await zip({ "conversations.json": [chat], "Conversations.json": [] })],
      labels
    )
  ).toBe("invalid")
  expect(await openFiles([await zip({ "projects.json": [] })], labels)).toBe(
    "missing"
  )
})
it("rejects oversized, unrelated or unreadable exports", async () => {
  expect(await openFiles([file(Array(10001).fill(null))], labels)).toBe("large")
  expect(await openFiles([file({})], labels)).toBe("invalid")
  // ChatGPT backups also use the filename conversations.json.
  expect(
    await openFiles([file([{ title: "Other", mapping: {} }])], labels)
  ).toBe("invalid")
  expect(await openFiles([file([])], labels)).toBe("empty")
  expect(await openFiles([file([{ chat_messages: [] }])], labels)).toBe("empty")
  await expect(
    openFiles([new File(["{"], "data.json")], labels)
  ).rejects.toThrow(SyntaxError)
})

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

it("keeps the legacy text of a message with an empty block list", async () => {
  const text = "  line one\n\n    line two"
  const data = await openFiles(
    [
      file([
        {
          name: "📚".repeat(100),
          chat_messages: [{ sender: "human", content: [], text }],
        },
      ]),
    ],
    labels
  )
  if (typeof data === "string") throw Error(data)
  const note = data.notes[0]!.file
  expect(new TextEncoder().encode(note.name).length).toBeLessThanOrEqual(244)
  expect(note.name.endsWith("📚.md")).toBe(true)
  expect(await note.text()).toContain(text)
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
