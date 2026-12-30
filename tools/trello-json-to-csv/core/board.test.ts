import { expect, it } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { convert } from "./board"

const file = (value: unknown) => new File([JSON.stringify(value)], "BOARD.JSON")
it("joins cards without multiplying rows and distinguishes list and card archives", async () => {
  const result = await convert([
    file({
      lists: [null, { id: "l", name: "Review", closed: true }],
      members: [
        { id: "a", fullName: "Ana" },
        { id: "b", username: "sam" },
      ],
      labels: [{ id: "red", color: "red" }],
      cards: [
        {},
        {
          id: "k",
          name: "日本語",
          idList: "l",
          idMembers: ["a", "b", "missing"],
          idLabels: ["red", "z"],
          desc: 'a, "b"\nline',
          closed: false,
          dueComplete: true,
          shortUrl: "link",
        },
        {
          name: " =2+2",
          labels: [{ name: "Ready" }, { color: "lime" }, { id: "id" }],
          idList: "x",
          url: "url",
          closed: true,
          desc: "text;@formula",
        },
      ],
    }),
  ])
  if (!("file" in result)) throw Error()
  expect(result.skipped).toBe(1)
  expect(result.preview).toEqual([
    ["日本語", "Review", "Ana; sam; missing", ""],
    ["' =2+2", "x", "", ""],
  ])
  const [, first, second] = readCsvRows(await result.file.text(), [","])
  expect(first).toEqual([
    "日本語",
    "Review",
    "Ana; sam; missing",
    "",
    "red; z",
    'a, "b"\nline',
    "",
    "true",
    "false",
    "true",
    "",
    "link",
    "k",
  ])
  expect(second).toEqual([
    "' =2+2",
    "x",
    "",
    "",
    "Ready; lime; id",
    "text;'@formula",
    "",
    "",
    "true",
    "",
    "",
    "url",
    "",
  ])
})
it("checks file, structure, count and expanded output limits", async () => {
  for (const input of [[], [file({ cards: [] })], [new File([], "a.zip")]])
    expect(await convert(input)).toEqual({ error: "error" })
  for (const large of [
    { size: 33554433, name: "a.json" } as File,
    file(JSON.parse("[".repeat(130) + "0" + "]".repeat(130))),
    file({ lists: [], cards: Array(50001).fill(null) }),
    file({
      lists: [],
      members: [{ id: "a", fullName: "x".repeat(20000) }],
      cards: [{ name: "A", idMembers: Array(1000).fill("a") }],
    }),
  ])
    expect(await convert([large])).toEqual({ error: "large" })
})

it("merges partial and reversed label arrays by ID, keeping equally named labels distinct", async () => {
  const result = await convert([
    file({
      lists: [],
      labels: [
        { id: "a", name: "Review" },
        { id: "b", name: "Important" },
        { id: "b2", name: "Important" },
        { id: "c", color: "red" },
        { id: "x", color: "yellow" },
      ],
      cards: [
        {
          name: "Partial",
          labels: [null, { id: "a" }],
          idLabels: ["a", "b", "orphan"],
        },
        {
          name: "Reversed",
          labels: ["x", "b", "b2"],
          idLabels: [{ id: "x", name: "Overdue", color: "yellow" }],
        },
        { name: "No IDs", labels: [{ name: "One" }, { color: "blue" }] },
        {
          name: "Both",
          labels: [{ id: "c", name: "Done" }],
          idLabels: ["c", "c"],
        },
      ],
    }),
  ])
  if (!("file" in result)) throw Error()
  expect(
    readCsvRows(await result.file.text(), [","])
      .slice(1)
      .map((row) => row[4])
  ).toEqual([
    "Review; Important; orphan",
    "Overdue; Important; Important",
    "One; blue",
    "Done",
  ])
})
