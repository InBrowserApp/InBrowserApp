import { expect, test } from "vitest"
import { splitJson, type SplitMode } from "./split"
const encode = (s: string) => new TextEncoder().encode(s)
function run(
  input: string,
  limit = 2,
  filename = "data.json",
  mode: SplitMode = "rows"
) {
  return splitJson(encode(input), filename, limit, mode)
}
async function contents(...args: Parameters<typeof run>) {
  const parts = run(...args)
  if ("kind" in parts) throw Error(parts.kind)
  return Promise.all(parts.files.map((f) => f.text()))
}
test("retains nested arrays, escaped punctuation, whitespace inside objects and numeric lexemes", async () => {
  const nested = JSON.stringify({ note: 'a,"]\\', a: [1, 2, { b: "c" }] })
  const raw = '{"big": 9007199254740993,"value":1.2300e+7}'
  expect(
    await contents("\uFEFF \n[ " + nested + ", " + raw + ",false,null, [] ]\t")
  ).toEqual(["[" + nested + "," + raw + "]", "[false,null]", "[[]]"])
})
test("respects exact UTF-8 limits, including array delimiters", async () => {
  expect(await contents('["😀",1,2]', 10, ".json", "bytes")).toEqual([
    '["😀",1]',
    "[2]",
  ])
  expect(run('[1,"😀"]', 7, "data.json", "bytes")).toEqual({
    kind: "tooLarge",
    row: 2,
    bytes: 8,
  })
})
test("handles blank lines, CRLF, a final line without LF and line-local failures", async () => {
  expect(await contents(" \r\n [1,2]\r\n\t\n15\n3", 2, "A.NDJSON")).toEqual([
    "[1,2]\n15\n",
    "3\n",
  ])
  expect(await contents("1\n2\n3", 4, "file.jsonl", "bytes")).toEqual([
    "1\n2\n",
    "3\n",
  ])
  expect(run("1\n\nundefined", 2, "test.jsonl")).toEqual({
    kind: "invalidLine",
    line: 3,
  })
  expect(run("1\n\uFEFF2", 2, "a.ndjson")).toEqual({
    kind: "invalidLine",
    line: 2,
  })
  expect(run(" \t\n", 2, "t.jsonl")).toEqual({ kind: "noRows" })
})
test("rejects malformed files and empty records without returning partial output", () => {
  for (const text of ["[]", "[ ]", " ", ""])
    expect(run(text)).toEqual({ kind: "noRows" })
  for (const text of [
    "1",
    "{}",
    "[",
    "[1,]",
    "[,1]",
    "[1,,2]",
    "[1,2,[3]",
    "[1 2]",
    '["x]',
    "[/*a*/0]",
    "[1,2] [3]",
  ])
    expect(run(text, 1)).toEqual({ kind: "invalidJson" })
  expect(
    splitJson(Uint8Array.of(91, 34, 255, 34, 93), "a.json", 1, "rows")
  ).toEqual({ kind: "encoding" })
})
test("bounds the number of parts", () => {
  expect(run(JSON.stringify(Array(2001).fill(1)), 1)).toEqual({
    kind: "tooMany",
  })
})

test("reserves space for numbering, extensions and temporary download suffixes", () => {
  for (const name of ["x".repeat(250) + ".json", "泳".repeat(82) + ".ndjson"]) {
    const lines = name.endsWith(".ndjson")
    const parts = run(lines ? "1\n2" : "[1,2]", 1, name)
    if ("kind" in parts) throw Error(parts.kind)
    const names = parts.files.map((f) => f.name)
    expect(names[1]).toMatch(/-part-0002\.(?:json|ndjson)$/)
    for (const path of [...names, parts.zipName]) {
      expect(encode(path + ".crdownload").length).toBeLessThanOrEqual(255)
      expect(path).not.toContain("�")
    }
  }
})
