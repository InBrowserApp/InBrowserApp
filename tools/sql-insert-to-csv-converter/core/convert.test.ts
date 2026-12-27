import { expect, test } from "vitest"
import { convert } from "./convert"
const run = (source: string | File, protect = true, nulls = false) =>
  convert({ source, protect, nulls })
test("reads multi-row statements, comments, quoted identifiers and preserves literal numbers", async () => {
  const sql =
    '-- seed\r\nINSERT INTO public."a.b" (id, "a""b", `c``d`) VALUES (0012, \'O\'\'Neil\',NULL),\n(9007199254740993123,\'Lee, Ana\',-2.4e+09);\ninsert into public."a.b" (id,"a""b",`c``d`) values (true, false, \'line\nbreak; --\')'
  expect(await run(sql)).toEqual({
    kind: "success",
    rows: 3,
    columns: 3,
    warning: false,
    text: 'id,"a""b",c`d\r\n0012,O\'Neil,\r\n9007199254740993123,"Lee, Ana",-2.4e+09\r\ntrue,false,"line\nbreak; --"',
  })
})
test("keeps quoted backslashes literal and accepts the companion converter's escaped strings", async () => {
  expect(
    await run(
      "INSERT INTO t VALUES ('a\\b', E'a\\\\b', E'it\\'s', NULL, 'NULL', '',+.3);",
      true,
      true
    )
  ).toMatchObject({ text: "a\\b,a\\b,it's,NULL,NULL,,+.3" })
  expect(await run("INSERT INTO t VALUES (NULL);")).toMatchObject({
    text: '""',
  })
})
test("protects dangerous text and headers while leaving negative numbers numeric", async () => {
  const sql = "INSERT INTO t (\"=name\",x,y) VALUES (' @SUM(A1)',-42,'=1+1')"
  expect(await run(sql)).toMatchObject({
    warning: true,
    text: "'=name,x,y\r\n' @SUM(A1),-42,'=1+1",
  })
  expect(await run(sql, false)).toMatchObject({
    warning: true,
    text: '=name,x,y\r\n" @SUM(A1)",-42,=1+1',
  })
})
test("rejects malformed or executable statements without returning partial rows", async () => {
  for (const suffix of [
    "SELECT 1",
    "insert x",
    "insert into (",
    "insert into t.",
    "insert into t ()",
    "insert into t (a",
    "insert into t select 1",
    "insert into t values 1",
    "insert into t values (1+2)",
    "insert into t values (now())",
    "insert into t values ('abc",
    "insert into t values (E'\\n')",
    "insert into t values (1) returning *",
  ]) {
    expect(await run("insert into t values (1);\r\n" + suffix)).toEqual({
      kind: "syntax",
      line: 2,
    })
  }
  for (const suffix of [
    "insert into other values (2)",
    "insert into t(a) values(2)",
    "insert into t values (2,3)",
  ])
    expect(await run("insert into t values (1);\n" + suffix)).toEqual({
      kind: "mismatch",
      line: 2,
    })
  expect(await run('insert into t(a,"a") values(1,2)')).toEqual({
    kind: "mismatch",
    line: 1,
  })
  expect(await run("insert into t(a,b) values\n(1)")).toEqual({
    kind: "mismatch",
    line: 2,
  })
  expect(await run(" -- no rows")).toEqual({ kind: "noData" })
})
test("bounds UTF-8 and cell counts and handles file inputs", async () => {
  const file = (part: BlobPart) => new File([part], "rows.sql")
  expect(await run(file("insert into t values (1)"))).toMatchObject({
    text: "1",
  })
  expect(await run(file(new Uint8Array([255])))).toEqual({ kind: "invalid" })
  expect(await run("a\0b")).toEqual({ kind: "invalid" })
  const large = "x".repeat(5000001)
  for (const source of [
    large,
    file(large),
    "INSERT INTO t VALUES (" + "0,".repeat(500000) + "1)",
  ])
    expect(await run(source)).toEqual({ kind: "limit" })
})
