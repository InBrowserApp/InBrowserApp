import { test, expect } from "vitest"
import { merge, fits } from "./merge"
function run(docs: (string | number[])[], collect = false) {
  return merge({
    files: docs.map(
      (doc, i) =>
        new File(
          [typeof doc === "string" ? doc : Uint8Array.from(doc)],
          i + ".json"
        )
    ),
    collect,
  })
}
test("preserves precision, nested properties and array order across three files", async () => {
  const r = await run([
    '\ufeff{"ui":{"dark":true,"a":[1,2]},"id":9007199254740993}',
    '{"ui":{"a":[2,3],"x":null},"value":1e400}',
    '{"ui":{"dark":false,"x":[]}}',
  ])
  expect(r.text).toContain("9007199254740993")
  expect(r.text).toContain("1e400")
  expect(JSON.parse(r.text!).ui).toEqual({
    dark: false,
    a: [1, 2, 2, 3],
    x: [],
  })
  expect(r.overwrites).toBe(2)
})
test("keeps inherited names as ordinary data and null as a value", async () => {
  const r = await run([
    '{"constructor":{"x":1},"old":true}',
    '{"__proto__":{"test":true},"constructor":{"y":2},"toString":null,"old":null}',
  ])
  expect(JSON.parse(r.text!)).toEqual(
    JSON.parse(
      '{"constructor":{"x":1,"y":2},"__proto__":{"test":true},"toString":null,"old":null}'
    )
  )
  expect(Object.hasOwn(Object.prototype, "test")).toBe(false)
})
test("concatenates arrays, refuses mixed roots, and can collect any values", async () => {
  expect(JSON.parse((await run(["[1]", "[2,3]"])).text!)).toEqual([1, 2, 3])
  expect((await run(["{}", "[]"])).mixed).toBe(true)
  expect(
    JSON.parse(
      (await run(["[]", "null", "0", "true", '"海"', "{}"], true)).text!
    )
  ).toEqual([[], null, 0, true, "海", {}])
})
test("rejects malformed data, duplicate conflicts, depth and oversized batches", async () => {
  const bad = await run([
    "{}",
    [255],
    "{",
    "[]",
    '{"a":1,"a":2}',
    "[".repeat(81) + "0" + "]".repeat(81),
  ])
  expect(bad).toEqual({ invalid: [1, 2, 4, 5] })
  expect(await run(["[]"])).toEqual({ invalid: [] })
  expect(fits([{ size: 2 * 1024 ** 2 } as File])).toBe(true)
  expect(fits([{ size: 2 * 1024 ** 2 + 1 } as File])).toBe(false)
  expect(fits(Array(101).fill(new File([], "x")))).toBe(false)
})
test("keeps large merges compact", async () => {
  const text = JSON.stringify(["x".repeat(70000)])
  expect((await run(["[]", text])).text).toBe(text)
})
test("rejects repeated names even for structurally similar arrays and objects", async () => {
  const files = [
    '{"a":{},"a":[]}',
    '{"a":{"0":1},"a":[1]}',
    '{"nested":[{"a":1,"\\u0061":1}]}',
    '{"a":1,"b":{"a":2}}',
  ]
  for (const collect of [false, true])
    expect(await run(files, collect)).toEqual({ invalid: [0, 1, 2] })
})
test("identifies a file that became unreadable", async () => {
  const bad = new File([], "bad.json")
  bad.arrayBuffer = async () => {
    throw Error("File inaccessible")
  }
  expect(
    await merge({
      files: [new File(["[]"], "first.json"), bad],
      collect: false,
    })
  ).toEqual({ invalid: [1], readFailed: true })
})
