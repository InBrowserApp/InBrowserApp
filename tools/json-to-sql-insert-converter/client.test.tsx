import { DatabaseSync } from "node:sqlite"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, limit, validName } from "./core/convert"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
const run = (text: string) => convert(text, "SQLite", "data", "")
test("inserts multiple SQLite batches with literal identifiers, text and missing keys", () => {
  const db = new DatabaseSync(":memory:")
  try {
    db.exec(
      'CREATE TABLE "test""data" ("select" TEXT, "__proto__" INTEGER, "tags" TEXT, "ok" INTEGER)'
    )
    const rows = Array.from({ length: 501 }, (_, i) =>
      i
        ? { select: "0012", ok: false }
        : {
            select: "O'Neil\r\n☕",
            ["__proto__"]: 17,
            tags: ["x", 2],
            ok: true,
          }
    )
    const sql = convert(
      JSON.stringify(rows),
      "SQLite",
      'test"data',
      "main"
    )!.sql!
    expect(sql.match(/INSERT INTO/g)).toHaveLength(2)
    db.exec(sql)
    expect(
      db.prepare('SELECT * FROM "test""data" ORDER BY rowid LIMIT 2').all()
    ).toEqual([
      { select: "O'Neil\r\n☕", ["__proto__"]: 17, tags: '["x",2]', ok: 1 },
      { select: "0012", ["__proto__"]: null, tags: null, ok: 0 },
    ])
  } finally {
    db.close()
  }
})
test("preserves PostgreSQL number tokens, case and null distinctions", () => {
  const r = convert(
    '{"x":9007199254740993123,"X":2.400,"a":true,"b":false,"c":null,"d":"","o":{"n":1e20}}',
    "PostgreSQL",
    "data",
    "public"
  )
  expect(r?.sql).toContain('INSERT INTO "public"."data" ("x", "X"')
  expect(r?.sql).toContain(
    `(9007199254740993123, 2.400, TRUE, FALSE, NULL, '', '{"n":1e20}')`
  )
  expect(
    convert(JSON.stringify({ x: "C:\\path\r\n" }), "PostgreSQL", "data", "")
      ?.sql
  ).toContain(String.raw`E'C:\\path\r\n'`)
  expect(run('{"x":1,"X":2}')?.error).toBe("invalidColumn")
})
test("rejects ambiguous records, duplicate keys, bad Unicode and excessive expansion", () => {
  for (const source of ["[]", "[{}]", "[null]", "1"])
    expect(run(source)?.error).toBe("invalidRecords")
  for (const source of ['{"obj":{"x":1,"x":2}}', '{"x":1,}', "[".repeat(30000)])
    expect(run(source)?.error).toBe("invalidJson")
  for (const value of ["\0", "\ud800"])
    expect(run(JSON.stringify({ value }))?.error).toBe("invalidText")
  expect(run('{"":2}')?.error).toBe("invalidColumn")
  expect(validName("é".repeat(32), "PostgreSQL")).toBe(false)
  expect(validName("a\nb", "SQLite")).toBe(false)
  expect(run("é".repeat(limit))?.error).toBe("large")
  const sparse = Array.from({ length: 257 }, (_, i) => ({ [i]: 1 }))
  expect(run(JSON.stringify(sparse.slice(0, 224)))?.error).toBe("large")
  expect(run(JSON.stringify(sparse))?.error).toBe("large")
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("changes dialect and target, downloads only valid results and clears", () => {
  render(<Tool messages={m} lang="en" />)
  click(m.example)
  click("PostgreSQL")
  fill(m.table, "people")
  fill(m.schema, "public")
  expect(
    (screen.getByLabelText(m.output) as HTMLTextAreaElement).value
  ).toContain('"public"."people"')
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "insert.sql")
  fill(m.table, " ")
  screen.getByText(m.invalidName)
  expect(
    screen.getByRole("button", { name: m.download }).hasAttribute("disabled")
  ).toBe(true)
  fill(m.table, "people")
  click(m.clear)
  fill(m.input, "{")
  screen.getByText(m.invalidJson)
})
test("file failures hide exports and a pending read cannot overwrite newer edits", async () => {
  const view = render(<Tool messages={m} lang="en" />)
  const open = (file: File) =>
    fireEvent.change(view.container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  open(new File(['{"x":1}'], "data.json"))
  await screen.findByDisplayValue('{"x":1}')
  open(new File(["a".repeat(limit + 1)], "large.json"))
  screen.getByText(m.large)
  expect((screen.getByLabelText(m.output) as HTMLTextAreaElement).value).toBe(
    ""
  )
  open(new File([new Uint8Array([255])], "bad.json"))
  await screen.findByText(m.fileError)
  open(new File(["[]"], "slow.json"))
  fill(m.input, '{"x":2}')
  await screen.findByDisplayValue(/\(2\);/)
})
