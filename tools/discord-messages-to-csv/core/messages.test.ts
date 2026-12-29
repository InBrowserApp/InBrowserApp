// @vitest-environment node
import { expect, it } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { readCsvRows } from "@workspace/record-csv"
import { convert } from "./messages"

const file = (body: string) => new File([body], "messages.json")
const message = {
  ID: "1234567890123456789",
  Timestamp: "2025-05-04 16:11:00",
  Contents: 'Hi, "Ada"\n☕',
}
async function archive(entries: Record<string, string>) {
  const blob = await createZip(
    Object.entries(entries).map(([path, json]) => ({ path, file: file(json) })),
    0,
    new AbortController().signal,
    () => {}
  )
  return new File([blob], "package.zip")
}

it("combines channel folders without rounding IDs or loading account data", async () => {
  const json = JSON.stringify([message])
  const result = await convert([
    await archive({
      "Account/user.json": "not JSON",
      "Messages/c123456789012345678/messages.json": json.replace(
        '"1234567890123456789"',
        "1234567890123456789"
      ),
      "Messages/456/messages.json": JSON.stringify([
        { ...message, Contents: "", Attachments: "https://example.org/a" },
      ]),
    }),
  ])
  if ("error" in result) throw Error(result.error)
  expect(readCsvRows(await result.file.text()).slice(1)).toEqual([
    ["123456789012345678", message.ID, message.Timestamp, message.Contents, ""],
    ["456", message.ID, message.Timestamp, "", "https://example.org/a"],
  ])
})

it("only reads channel exports from the messages folder or its extracted root", async () => {
  const json = JSON.stringify([message])
  const result = await convert([
    await archive({
      "Account/456/messages.json": json,
      "__MACOSX/Messages/c123/messages.json": "unrelated",
      "package/Messages/c123/messages.json": json,
      "c789/messages.json": json,
    }),
  ])
  if ("error" in result) throw Error(result.error)
  expect(
    readCsvRows(await result.file.text())
      .slice(1)
      .map((row) => row[0])
  ).toEqual(["123", "789"])
})

it("protects formula prefixes across batches while retaining original text beyond the preview", async () => {
  const rows = Array(2000).fill({ ...message, Contents: "\u200b＝1;=A1" })
  rows[0] = { ...message, Contents: "x".repeat(900) }
  const result = await convert([
    file(JSON.stringify([...rows, null, { ...message, Attachments: 5 }])),
  ])
  if ("error" in result) throw Error(result.error)
  expect(result.skipped).toBe(2)
  expect(result.preview).toHaveLength(10)
  expect(result.preview[0]![1]).toHaveLength(512)
  const csv = readCsvRows(await result.file.text())
  expect(csv).toHaveLength(2001)
  expect(csv[1]![3]).toHaveLength(900)
  expect(csv[1001]).toEqual([
    "",
    message.ID,
    message.Timestamp,
    "'\u200b＝1;'=A1",
    "",
  ])
})

it("does not export duplicate channels, unsupported files or partial archives", async () => {
  const duplicate = await archive({
    "Messages/c123/messages.json": "[]",
    "Messages/123/messages.json": "[]",
  })
  for (const input of [
    [duplicate],
    [new File([], "x.csv")],
    [file("{}")],
    [file("[]"), file("[]")],
  ])
    expect(await convert(input)).toEqual({ error: "error" })
  expect(await convert([file("[]")])).toEqual({ error: "empty", skipped: 0 })
  await expect(convert([file("[")])).rejects.toThrow(SyntaxError)
})

it("keeps ten preview rows across text-sized batches", async () => {
  const rows = Array(12).fill(message)
  rows[0] = { ...message, Contents: '",[]{}\\'.repeat(180000) }
  const result = await convert([file(JSON.stringify(rows))])
  if ("error" in result) throw Error(result.error)
  expect(result.preview).toHaveLength(10)
  expect(result.preview[1]![1]).toBe(message.Contents)
  expect(result.total).toBe(12)
})

it("counts omitted rows across channel files before parsing dense arrays", async () => {
  const zip = await archive({
    "Messages/c1/messages.json": "[" + "0,".repeat(499999) + "0]",
    "Messages/c2/messages.json": JSON.stringify([message]),
  })
  expect(await convert([zip])).toEqual({ error: "large" })
  expect(await convert([file("[" + "0,".repeat(500000) + "0]")])).toEqual({
    error: "large",
  })
})

it("bounds nested arrays before allocating unsupported message values", async () => {
  for (const source of [
    "[[" + "0,".repeat(500000) + "0]]",
    "[".repeat(65) + " ".repeat(1000000) + "]".repeat(65),
  ])
    expect(await convert([file(source)])).toEqual({ error: "large" })
})

it("bounds the archive, individual channel files and number of messages", async () => {
  for (const size of [33, 513]) {
    const input = file("")
    Object.defineProperty(input, "size", { value: size * 1024 * 1024 })
    expect(await convert([input])).toEqual({ error: "large" })
  }
  expect(await convert([file("[" + "null,".repeat(500000) + "null]")])).toEqual(
    { error: "large" }
  )
})

it("ignores metadata and preserves attachment-only messages in localized exports", async () => {
  const path = "Nachrichten/c123456789012345678/messages.json"
  const row = {
    ...message,
    Contents: "",
    Attachments: "https://example.org/a https://example.org/b",
  }
  const zip = await archive({
    ["__MACOSX/" + path]: "unrelated",
    "Nachrichten/c123456789012345678/channel.json": "unread metadata",
    [path]: JSON.stringify([row]),
  })
  const result = await convert([zip])
  if ("error" in result) throw Error(result.error)
  expect(result.preview).toEqual([[row.Timestamp, "", row.Attachments]])
  expect(readCsvRows(await result.file.text())[1]).toEqual([
    "123456789012345678",
    row.ID,
    row.Timestamp,
    "",
    row.Attachments,
  ])
})

it("recognizes a localized root once without matching unrelated directories", async () => {
  const json = JSON.stringify([message])
  const zip = await archive({
    "package/Nachrichten/c456/messages.json": json,
    "package/Nachrichten/c123/messages.json": json,
    "package/Nachrichten/c123/channel.json": "{}",
    "other/Nachrichten/c789/messages.json": json,
  })
  const result = await convert([zip])
  if ("error" in result) throw Error(result.error)
  expect(
    readCsvRows(await result.file.text())
      .slice(1)
      .map((row) => row[0])
  ).toEqual(["456", "123"])
})
