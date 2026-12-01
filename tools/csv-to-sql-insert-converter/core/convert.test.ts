import { DatabaseSync } from "node:sqlite"
import { expect, it } from "vitest"
import { convertCsvToSql, type Options } from "./convert"

const defaults: Options = {
  table: "data",
  schema: "",
  dialect: "sqlite",
  delimiter: "auto",
  header: true,
  emptyAsNull: false,
}

function convert(input: string, settings: Partial<Options> = {}) {
  return convertCsvToSql(input, { ...defaults, ...settings })
}

function generated(input: string, settings: Partial<Options> = {}) {
  const result = convert(input, settings)
  expect(result.kind).toBe("success")
  if (result.kind !== "success") throw new Error("Expected generated SQL")
  return result
}

it("keeps CR and LF inside quoted fields while normalizing mixed record endings", () => {
  const result = generated(
    'id,value\n1,first\r\n2,"line ""one""\r\nline two\rline three"\r3,last\n'
  )
  expect(result.rows).toBe(3)
  expect(result.sql).toContain("('1', 'first'),\n")
  expect(result.sql).toContain("('2', 'line \"one\"\r\nline two\rline three')")
  expect(result.sql).toContain("('3', 'last');\n")
})

it("round-trips quoted identifiers, leading zeroes and multiline text through SQLite", () => {
  const result = generated(
    '\ufeffsku,"full ""name""",notes\r\n0012,O\'Connor,"C:\\imports\\new\r\nGift, include card"\r\n0041,郑,\r\n',
    { table: 'sale"lines', schema: "main" }
  )
  expect(result).toMatchObject({ rows: 2, columns: 3 })
  const db = new DatabaseSync(":memory:")
  try {
    db.exec(
      'CREATE TABLE "sale""lines" ("sku" TEXT, "full ""name""" TEXT, "notes" TEXT)'
    )
    db.exec(result.sql)
    expect(db.prepare('SELECT * FROM "sale""lines"').all()).toEqual([
      {
        sku: "0012",
        'full "name"': "O'Connor",
        notes: "C:\\imports\\new\r\nGift, include card",
      },
      { sku: "0041", 'full "name"': "郑", notes: "" },
    ])
  } finally {
    db.close()
  }
})

it("quotes PostgreSQL backslashes explicitly and preserves quoted case-sensitive names", () => {
  const result = generated("sku,SKU,note\n0012,O'Connor,C:\\new\n", {
    table: "Order Details",
    dialect: "postgresql",
    schema: "sales",
  })
  expect(result.sql).toBe(
    'INSERT INTO "sales"."Order Details" ("sku", "SKU", "note") VALUES\n' +
      "  ('0012', 'O''Connor', E'C:\\\\new');\n"
  )
})

it("detects short semicolon and tab input including the final line ending", () => {
  for (const delimiter of [";", "\t"]) {
    const result = generated(`id${delimiter}note\r\n0012${delimiter}hello\r\n`)
    expect(result.sql).toContain("('0012', 'hello')")
    expect(result.columns).toBe(2)
  }
})

it("uses TSV filenames and Excel separator directives in automatic mode", () => {
  const tsv = "surname,given\tage\nDoe,Jane\t32\n"
  expect(convertCsvToSql(tsv, defaults, "people.TSV")).toMatchObject({
    kind: "success",
    columns: 2,
    sql: 'INSERT INTO "data" ("surname,given", "age") VALUES\n  (\'Doe,Jane\', \'32\');\n',
  })
  expect(
    convertCsvToSql(
      "id;name\n1;Mira\n",
      { ...defaults, delimiter: ";" },
      "rename.tsv"
    )
  ).toMatchObject({ kind: "success", columns: 2 })
  expect(generated("\uFEFFsep=;\r\nid;name\r\n1;Mira\n").sql).toContain(
    "('1', 'Mira')"
  )
  expect(generated('"sep=;"\nvalue\n').sql).toContain('("sep=;")')
})

it("supports explicit separators, headerless data and optional NULLs", () => {
  const result = generated('0012;\r0013;""\r0014;" "\r', {
    delimiter: ";",
    header: false,
    emptyAsNull: true,
    schema: "  ",
  })
  expect(result.sql).toBe(
    'INSERT INTO "data" VALUES\n' +
      "  ('0012', NULL),\n  ('0013', NULL),\n  ('0014', ' ');\n"
  )
  expect(generated('label\n""\n', { emptyAsNull: true }).sql).toContain(
    "(NULL)"
  )
  expect(generated('""\n', { header: false }).sql).toContain("('')")
})

it("reports CSV logical record and field positions", () => {
  expect(convert('a,b\n"unfinished')).toEqual({ kind: "invalidCsv", row: 2 })
  expect(convert('a,b\n1,"two\nlines"\n3')).toEqual({
    kind: "wrongWidth",
    row: 3,
    actual: 1,
    expected: 2,
  })
  for (const delimiter of [";", "\t"]) {
    expect(convert(`a${delimiter}b\n0012\n`)).toEqual({
      kind: "wrongWidth",
      row: 2,
      actual: 1,
      expected: 2,
    })
  }
  expect(generated("label\ntext with;punctuation").sql).toContain(
    "('text with;punctuation')"
  )
  expect(convert("a,b\n1,\0")).toEqual({ kind: "nulValue", row: 2, column: 2 })
  for (const source of ["", "\ufeff", "a,b\n"]) {
    expect(convert(source)).toEqual({ kind: "noRecords" })
  }
})

it("checks destination and column identifiers according to the selected dialect", () => {
  expect(convert("a,b\n1,2", { table: "" })).toEqual({ kind: "invalidTable" })
  expect(convert("a,b\n1,2", { schema: "bad\0schema" })).toEqual({
    kind: "invalidSchema",
  })
  expect(convert("a,\n1,2")).toEqual({ kind: "invalidColumn", column: 2 })
  expect(convert("a,A\n1,2")).toEqual({ kind: "duplicateColumn", column: 2 })
  expect(convert("Å,å\n1,2")).toMatchObject({ kind: "success" })
  expect(convert("a,a\n1,2", { dialect: "postgresql" })).toEqual({
    kind: "duplicateColumn",
    column: 2,
  })
  expect(
    convert("a\n1", { dialect: "postgresql", table: "名".repeat(22) })
  ).toEqual({ kind: "invalidTable" })
  expect(
    convert("a\n1", { dialect: "postgresql", table: "名".repeat(21) })
  ).toMatchObject({ kind: "success" })
})

it("writes bounded statements for larger imports", () => {
  const source =
    "id\n" + Array.from({ length: 501 }, (_, i) => i + 1).join("\n")
  const result = generated(source)
  expect(result.rows).toBe(501)
  expect(result.sql.split("INSERT INTO")).toHaveLength(3)
  expect(result.sql).toMatch(
    /\('500'\);\n\nINSERT INTO .+ VALUES\n  \('501'\);\n$/
  )
})
