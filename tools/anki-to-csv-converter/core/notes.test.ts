// @vitest-environment node
import { expect, test, vi } from "vitest"
import { constants, zstdCompressSync } from "node:zlib"
import { createZip } from "@workspace/archive/write-zip"
import { openZipArchive } from "@workspace/archive/zip"
import { readCsvRows } from "@workspace/record-csv"
import initSqlJs from "sql.js"
import { convert } from "./package"
import { exportNotes } from "./notes"

vi.mock("sql.js/dist/sql-wasm-browser.js", () => ({
  default: async (options: { locateFile: () => string }) => {
    options.locateFile()
    return initSqlJs()
  },
}))
vi.mock("@workspace/archive/zip", { spy: true })

async function archive(contents: Record<string, Uint8Array>) {
  const blob = await createZip(
    Object.entries(contents).map(([path, bytes]) => ({
      path,
      file: new File([new Uint8Array(bytes)], path),
    })),
    0,
    new AbortController().signal,
    () => {}
  )
  return new File([blob], "deck.apkg")
}
async function read(file: File) {
  return convert({ file, html: false })
}
async function database(sql: string) {
  const SQL = await initSqlJs()
  const db = new SQL.Database()
  db.run(sql)
  const data = db.export()
  db.close()
  return data
}
const schema = "CREATE TABLE notes(id INTEGER PRIMARY KEY,flds TEXT,tags TEXT);"
test("prefers the real collection to placeholders and exports notes, not cards", async () => {
  const bytes = await database(
    schema +
      "INSERT INTO notes VALUES(1,'<b>A</b>'||char(31)||'B',' tag '),(2,'C','');"
  )
  for (const name of [
    "collection.anki2",
    "collection.anki21",
    "collection.anki21b",
  ]) {
    const file = await archive({
      "collection.anki2": new Uint8Array(2),
      [name]: name.endsWith("b") ? zstdCompressSync(bytes) : bytes,
    })
    const result = await read(file)
    if ("error" in result) throw new Error(result.error)
    expect(result.preview).toEqual([
      ["A", "B", "tag"],
      ["C", "", ""],
    ])
    expect(readCsvRows(await result.file.text())).toEqual([
      ["Field 1", "Field 2", "Tags"],
      ...result.preview,
    ])
  }
})
test("ignores active HTML and preserves cloze syntax, image alt text and table cells", () => {
  const html =
    '<p>x&amp;y<br>{{c1::A}}</p><script>bad()</script><!-- no --><img alt="abc"><img src="https://example.com"><table><tr><td>1</td><td>2</td></tr></table>'
  expect(exportNotes([[html, ""]], false)).toMatchObject({
    preview: [["x&y\n{{c1::A}}\nabc\n1\t2", ""]],
  })
  expect(exportNotes([[html, ""]], true)).toMatchObject({
    preview: [[html, ""]],
  })
})
test("protects spreadsheet formulas and keeps long values after preview and batch limits", async () => {
  const rows = Array(501).fill(["=X;=Y", " +tag "])
  rows[0] = ["文".repeat(600), "a"]
  const result = exportNotes(rows, false)
  if ("error" in result) throw new Error(result.error)
  expect(result.protected).toBe(true)
  expect(exportNotes([["A;=B", ""]], true)).toMatchObject({ protected: true })
  expect(result.preview).toHaveLength(10)
  expect(result.preview[0]![0]).toHaveLength(512)
  const csv = readCsvRows(await result.file.text())
  expect(csv[1]).toEqual(rows[0])
  expect(csv[501]).toEqual(["'=X;'=Y", "'+tag"])
})
test("returns errors for damaged decks, missing tables, malformed or oversized notes", async () => {
  const empty = await database(schema)
  expect(await read(await archive({ "collection.anki2": empty }))).toEqual({
    error: "empty",
  })
  for (const file of [
    new File([], "x"),
    await archive({ media: empty }),
    await archive({
      "collection.anki2": await database(
        schema + "INSERT INTO notes VALUES (1,'A'||char(0)||'B','')"
      ),
    }),
    await archive({
      "collection.anki2": await database("CREATE VIEW notes AS SELECT 1"),
    }),
  ]) {
    expect(await read(file)).toEqual({ error: "error" })
  }
  for (const fields of [
    [null, ""],
    ["A", 2],
  ])
    expect(exportNotes([fields], false)).toEqual({ error: "error" })
  for (const data of [
    [["x".repeat(262145), ""]],
    [["\x1f".repeat(100), ""]],
    Array(50001).fill(["a", ""]),
    Array(5001).fill(["\x1f".repeat(99), ""]),
  ])
    expect(exportNotes(data, false)).toEqual({ error: "large" })
  expect(await read({ size: 210000000 } as File)).toEqual({ error: "large" })
  expect(
    await read(
      await archive({
        "collection.anki21b": zstdCompressSync(
          new Uint8Array(32 * 1024 ** 2 + 1),
          { params: { [constants.ZSTD_c_contentSizeFlag]: 0 } }
        ),
      })
    )
  ).toEqual({ error: "large" })
})
test("rejects duplicate collection entries and checks the size before extraction", async () => {
  for (const count of [1, 2]) {
    const dispose = vi.fn()
    vi.mocked(openZipArchive).mockResolvedValueOnce({
      entries: Array(count).fill({
        path: "collection.anki2",
        size: 34_000_000,
      }),
      dispose,
    } as unknown as Awaited<ReturnType<typeof openZipArchive>>)
    expect(await read(new File([], "test.apkg"))).toEqual({
      error: count === 1 ? "large" : "error",
    })
    expect(dispose).toHaveBeenCalled()
  }
})
test("bounds declared Zstandard sizes before decoding and rejects trailing frames", async () => {
  const magic = [40, 181, 47, 253]
  const cases: [number[], string][] = [
    [[0, 0, 0, 0], "error"],
    [[...magic, 160, 1, 0, 0, 2], "large"],
    [[...magic, 0, 121], "large"],
    [[...magic, 224, 0, 0, 0, 0, 1, 0, 0, 0], "large"],
    [[...magic, 0, 88, 3, 0, 0, 0, 0], "error"],
    [[...magic, 0, 88, 1, 0, 0], "error"],
  ]
  for (const [bytes, error] of cases)
    expect(
      await read(await archive({ "collection.anki21b": new Uint8Array(bytes) }))
    ).toEqual({ error })
})
