import { expect, it } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { convert } from "./tasks"

const file = (value: unknown) => new File([JSON.stringify(value)], "Tasks.JSON")
it("resolves parents within a list, keeps both dates and protects CSV cells", async () => {
  const result = await convert([
    file({
      kind: "tasks#taskLists",
      items: [
        { kind: "tasks#tasks" },
        {
          title: "Work",
          id: "l",
          items: [
            {
              parent: "p",
              title: "=Test",
              status: "needsAction",
              due: "2026-05-01T00:00:00Z",
              scheduled_time: [
                null,
                { start: "old" },
                { start: "2026-04-30T23:00:00-02:00", current: true },
              ],
              notes: 'line, "one"\nline;=1+2',
              id: "c",
              deleted: false,
              hidden: true,
            },
            {
              id: "p",
              title: "Project",
              status: "completed",
              completed: "done",
              updated: "change",
            },
            { id: "x", deleted: true },
            null,
            {},
            {
              notes: "Only notes",
              scheduled_time: [{ start: "first" }, { start: "later" }],
            },
          ],
        },
        {
          title: "Home",
          items: [
            { id: "p", title: "Other" },
            { id: "p", title: "Duplicate" },
            { title: "Child", parent: "p" },
          ],
        },
        { title: "More", items: [{ title: "Orphan", parent: "p" }] },
      ],
    }),
  ])
  if (!("file" in result)) throw Error()
  expect(result.total).toBe(8)
  expect(result.skipped).toBe(2)
  expect(result.preview[2]).toEqual(["", "Work", "", "deleted"])
  const [header, ...rows] = readCsvRows(await result.file.text(), [","])
  expect(header).toHaveLength(14)
  expect(rows[0]).toEqual([
    "'=Test",
    "Work",
    "Project",
    "needsAction",
    "2026-05-01T00:00:00Z",
    "2026-04-30T23:00:00-02:00",
    'line, "one"\nline;\'=1+2',
    "",
    "",
    "c",
    "p",
    "l",
    "false",
    "true",
  ])
  expect(rows[1]!.slice(7, 9)).toEqual(["done", "change"])
  expect(rows[3]![5]).toBe("first")
  for (const row of rows.slice(-2)) {
    expect(row[2]).toBe("")
    expect(row[10]).toBe("p")
  }
})

it("bounds file size, nesting and total task count", async () => {
  for (const large of [
    { size: 33554433, name: "a.json" } as File,
    file(JSON.parse("[".repeat(130) + "0" + "]".repeat(130))),
    file({ items: [{ items: Array(50000).fill(null) }, { items: [{}] }] }),
  ])
    expect(await convert([large])).toEqual({ error: "large" })
})

it("reports oversized expanded rows even for small input files", async () => {
  const list = {
    title: "x".repeat(20000),
    items: Array(1000).fill({ title: "x" }),
  }
  expect(await convert([file({ items: [list] })])).toEqual({
    error: "expanded",
  })
})

it("distinguishes empty lists from unrelated JSON", async () => {
  for (const input of [
    [],
    [new File([], "a.zip")],
    [file(null)],
    [file({ items: [{}] })],
    [file({ kind: "tasks#tasks", items: [] })],
  ])
    expect(await convert(input)).toEqual({ error: "error" })
  expect(await convert([file({ items: [] })])).toEqual({
    error: "empty",
    skipped: 0,
  })
})
