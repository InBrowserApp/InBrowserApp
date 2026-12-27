import { expect, test } from "vitest"
import { convert } from "./core/convert"
function run(source: string | File, widths = "4,12,*", trim = true) {
  return convert({ source, widths, trim })
}
test("retains zeros, quotes, commas and interior spaces across record endings", async () => {
  expect(
    await run(
      '\uFEFF0007Lee, Sam    West\r\n\r0012Ana Cruz    North\n0099"A"         South\n'
    )
  ).toEqual({
    kind: "success",
    rows: 3,
    columns: 3,
    short: 0,
    warning: false,
    text: '0007,"Lee, Sam",West\r\n0012,Ana Cruz,North\r\n0099,"""A""",South',
  })
})
test("counts code points, preserves blank fields and reports short rows", async () => {
  expect(await run("🌱茶  12\nAB\nCDx", "2, 2,2")).toMatchObject({
    text: "🌱茶,,12\r\nAB,,\r\nCD,x,",
    short: 2,
  })
  expect(await run(" X  Z", "2,2,*", false)).toMatchObject({
    text: '" X","  ",Z',
  })
})
test("never drops trailing data or guesses tab positions", async () => {
  expect(await run("ab\n\nxzz", "1,1")).toEqual({ kind: "overflow", line: 3 })
  expect(await run("AB\r\n\t")).toEqual({ kind: "tabs", line: 2 })
  expect(await run("\r\n")).toEqual({ kind: "noData" })
  expect(await run("a\0b")).toEqual({ kind: "invalid" })
})
test("requires two to 100 valid widths with a wildcard only at the end", async () => {
  for (const spec of [
    "",
    "2",
    "*,1",
    "3,,*",
    "2,0",
    "3,-1",
    "1.5,*",
    "1,9007199254740992",
    "1,".repeat(100) + "*",
  ]) {
    expect(await run("abcd", spec)).toEqual({ kind: "layout" })
  }
})
test("reads UTF-8 files strictly and enforces input and cell limits", async () => {
  expect(await run(new File(["a🪴"], "data.txt"), "1,*")).toMatchObject({
    text: "a,🪴",
  })
  expect(await run(new File([new Uint8Array([255])], "x"))).toEqual({
    kind: "invalid",
  })
  const large = "a".repeat(5000001)
  for (const data of [
    large,
    "🍀".repeat(1250001),
    new File([large], "big.txt"),
  ]) {
    expect(await run(data)).toEqual({ kind: "limit" })
  }
  expect(await run("a\n".repeat(5001), "1,".repeat(99) + "*")).toEqual({
    kind: "limit",
  })
})

test("flags potential spreadsheet formulas without changing the field", async () => {
  expect(await run("AB =1+1", "2,*")).toMatchObject({
    text: "AB,=1+1",
    warning: true,
  })
})
