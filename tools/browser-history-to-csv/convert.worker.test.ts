import { beforeAll, expect, test, vi } from "vitest"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import initSqlJs, { type SqlJsStatic } from "sql.js"
import type { Result, Source } from "./core/history"

vi.mock("./limits", () => ({ maxBytes: 200000, maxVisits: 2000 }))
const init = vi.hoisted(() => vi.fn())
vi.mock("sql.js/dist/sql-wasm-browser.js", () => ({ default: init }))
let SQL: SqlJsStatic
beforeAll(async () => {
  const require = createRequire(import.meta.url)
  SQL = await initSqlJs({
    wasmBinary: Uint8Array.from(
      readFileSync(require.resolve("sql.js/dist/sql-wasm.wasm"))
    ).buffer,
  })
  init.mockImplementation(({ locateFile }) => {
    locateFile()
    return SQL
  })
  await import("./convert.worker")
})
async function run(data: Source) {
  const reply = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  try {
    await self.onmessage?.call(self, { data } as MessageEvent<Source>)
    return reply.mock.lastCall![0] as Result
  } finally {
    reply.mockRestore()
  }
}
function file(sql: string) {
  const db = new SQL.Database()
  try {
    db.run(sql)
    return new File([Uint8Array.from(db.export()).buffer], "History")
  } finally {
    db.close()
  }
}
const schema =
  "CREATE TABLE urls(id INTEGER PRIMARY KEY,url TEXT,title TEXT); CREATE TABLE visits(id INTEGER PRIMARY KEY,url INTEGER,visit_time INTEGER);"
test("converts Chromium integers exactly and preserves multiple visits in descending order", async () => {
  const result = await run(
    file(
      schema +
        `
 INSERT INTO urls VALUES(1,'https://Docs.example.org:8080/資料?q=a,b','=2+3'),(2,'about:blank',NULL),(3,'bad url','a;=3');
 INSERT INTO visits VALUES(1,1,13348540800123455),(2,1,13348540800123456),(3,2,11644473600000000),(4,3,11644473600000001);`
    )
  )
  if ("error" in result) throw Error(result.error)
  expect(result.sites).toBe(1)
  expect(result.preview[0]).toEqual([
    "2024-01-01T00:00:00.123456Z",
    "docs.example.org",
    "=2+3",
  ])
  expect(await result.file.text()).toBe(
    "\uFEFFvisited_utc,hostname,title,url\r\n" +
      '2024-01-01T00:00:00.123456Z,docs.example.org,"\'=2+3","https://Docs.example.org:8080/資料?q=a,b"\r\n' +
      '2024-01-01T00:00:00.123455Z,docs.example.org,"\'=2+3","https://Docs.example.org:8080/資料?q=a,b"\r\n' +
      "1970-01-01T00:00:00.000001Z,,a;'=3,bad url\r\n" +
      "1970-01-01T00:00:00.000000Z,,,about:blank\r\n"
  )
})
test("reads Firefox microseconds and limits preview text without shortening the CSV", async () => {
  const long = "a".repeat(510) + "🙂end"
  const result = await run({ titles: [long, "本"] })
  if ("error" in result) throw Error(result.error)
  expect(result.total).toBe(3)
  expect(result.preview[0]).toEqual([
    "2024-01-01T00:00:00.123456Z",
    "maps.example.org",
    "a".repeat(510) + "…",
  ])
  expect(await result.file.text()).toContain(long)
})
test("keeps one header across batches", async () => {
  const result = await run(
    file(
      schema +
        `
 INSERT INTO urls VALUES(1,'https://example.org/','@title');
 WITH RECURSIVE seq(i) AS (VALUES(1) UNION ALL SELECT i+1 FROM seq WHERE i<2000)
 INSERT INTO visits SELECT i,1,11644473600000000+i FROM seq;`
    )
  )
  if ("error" in result) throw Error(result.error)
  expect(result.preview).toHaveLength(10)
  expect((await result.file.text()).trim().split("\r\n")).toHaveLength(2001)
})
test("rejects unrelated or malformed databases without returning partial data", async () => {
  expect(await run(new File(["{}"], "History"))).toEqual({ error: "invalid" })
  expect(await run(new File(["x".repeat(120)], "History"))).toEqual({
    error: "invalid",
  })
  expect(await run({ size: 104857601 } as File)).toEqual({ error: "large" })
  expect(await run(file(schema))).toEqual({ error: "empty" })
  for (const sql of [
    "CREATE TABLE docs(id)",
    "CREATE VIEW visits AS SELECT 1;CREATE TABLE urls(id)",
    schema + "INSERT INTO visits VALUES(1,1,13348540800123456)",
    schema +
      "INSERT INTO urls VALUES(1,'a',NULL);INSERT INTO visits VALUES(1,1,1)",
  ]) {
    expect(await run(file(sql))).toEqual({ error: "invalid" })
  }
  expect(
    await run(
      file(
        "CREATE TABLE visits(id INTEGER PRIMARY KEY);CREATE TABLE urls(id INTEGER PRIMARY KEY)"
      )
    )
  ).toEqual({ error: "error" })
})

test("stops at visit and CSV byte limits without a partial download", async () => {
  for (const [count, title] of [
    [2001, "a"],
    [1000, "a".repeat(250)],
    [500, "界".repeat(150)],
  ] as const) {
    const source = file(
      schema +
        `
  INSERT INTO urls VALUES(1,'https://example.org/','${title}');
  WITH RECURSIVE seq(i) AS (VALUES(1) UNION ALL SELECT i+1 FROM seq WHERE i<${count})
  INSERT INTO visits SELECT i,1,11644473600000000+i FROM seq;`
    )
    expect(source.size).toBeLessThan(200000)
    expect(await run(source)).toEqual({ error: "large" })
  }
})

test.each([
  ["urls", "visits", "url", "visit_time", "13348540800123456"],
  [
    "moz_places",
    "moz_historyvisits",
    "place_id",
    "visit_date",
    "1704067200123456",
  ],
])(
  "rejects duplicate page IDs in %s instead of inventing visits",
  async (pages, visits, key, time, value) => {
    const source = file(`
 CREATE TABLE ${pages}(id INTEGER,url TEXT,title TEXT, PRIMARY KEY(id,url));
 INSERT INTO ${pages} VALUES(1,'https://one.example/','One'),(1,'https://two.example/','Two');
 CREATE TABLE ${visits}(id INTEGER PRIMARY KEY,${key} INTEGER,${time} INTEGER);
 INSERT INTO ${visits} VALUES(1,1,${value});`)
    expect(await run(source)).toEqual({ error: "invalid" })
  }
)
