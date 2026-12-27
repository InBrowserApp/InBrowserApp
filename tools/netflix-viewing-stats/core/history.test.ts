import { expect, test } from "vitest"
import { parse, type Order } from "./history"
function history(rows: string, order?: Order) {
  const result = parse("Title,Date\n" + rows, order)
  if (!(result instanceof Map)) throw new Error(JSON.stringify(result))
  return result
}
test("counts full titles and calendar dates, including repeats and a new year", () => {
  const result = history(
    '"A: B, C",1/1/25\nA,12/30/24\nA,12/31/24\nA,12/31/2024\nA,03/21/25'
  )
  expect([...result.keys()]).toEqual(["all", "2024", "2025"])
  expect(result.get("all")).toMatchObject({
    entries: 5,
    titles: 2,
    streak: 3,
    days: 4,
  })
  expect(result.get("2024")?.streak).toBe(2)
  expect(result.get("2025")?.streak).toBe(1)
  expect(result.get("all")!.busy.map((day) => day.time)).toEqual([
    Date.UTC(2024, 11, 31),
    Date.UTC(2025, 2, 21),
    Date.UTC(2025, 0, 1),
    Date.UTC(2024, 11, 30),
  ])
})
test("does not silently choose between valid date interpretations", () => {
  const input = "A,03/04/24\nB,04/04/24"
  expect(parse("Title,Date\n" + input)).toEqual({ sample: "03/04/24" })
  expect(history(input, "dmy").get("all")?.streak).toBe(2)
  expect(history(input, "mdy").get("all")?.streak).toBe(1)
  expect(history("A,01/01/24").get("all")?.streak).toBe(1)
  expect(parse("Title,Date\nA,13/01/24", "mdy")).toBe("dates")
  expect(parse("Title,Date\nA,01/13/24", "dmy")).toBe("dates")
})
test("handles localized headings, quotes, leap days, BOM, bidirectional controls and digits", () => {
  const result = parse(
    '\uFEFFTitel;Datum\r\n"First; film";28.02.2024\r\n"Two ""words""";２９／０２／２４\r\nB;١‏/٣‏/٢٤\r\nC;2024-03-02'
  )
  expect(result).toBeInstanceOf(Map)
  if (result instanceof Map) {
    const stats = result.get("all")!
    expect(stats.streak).toBe(4)
    expect(stats.months.slice(1, 3)).toEqual([2, 2])
    expect(stats.busy[2]?.titles).toEqual(['Two "words"'])
  }
})
test("rejects inconsistent and impossible dates and malformed files", () => {
  expect(parse("Title,Date\n")).toBe("empty")
  for (const row of [
    "A,01/15/25\nB,16/01/25",
    "X,29/2/23",
    "X,2024-00-01",
    "Y,2024-13-01",
    "A,1999-01-01",
    "Y,2025-01-00",
    "B,2100-01-01",
    "X,not a date",
  ])
    expect(parse("Title,Date\n" + row)).toBe("dates")
  for (const bad of [
    "Title,Date,Time",
    "A,2002-01-01",
    "Title,Date\n,1/1/24",
    "Title,Date\nA,",
    'Title,Date\n"A,12/01/24',
  ])
    expect(parse(bad)).toBe("invalid")
  expect(parse("Title,Date\n" + "A,1/1/25\n".repeat(100001))).toBe("limit")
})
test("keeps full totals when limiting the busiest dates and title previews", () => {
  const stats = history(
    "A,1/14/25\n".repeat(15) +
      [1, 2, 3, 4, 5, 6].map((n) => "A,1/" + n + "/25").join("\n")
  ).get("all")!
  expect(stats.busy).toHaveLength(5)
  expect(stats.busy[0]?.count).toBe(15)
  expect(stats.busy[0]?.titles).toHaveLength(10)
})

test("uses only the header to detect delimiters with CR row endings", () => {
  const report = parse('Title,Date\r"Foo; Bar",12/31/25')
  expect(report).toBeInstanceOf(Map)
  expect(parse("Title,Date\nA," + "1".repeat(65))).toBe("dates")
})
test("abbreviates long title previews without merging distinct records", () => {
  const prefix = "🎬".repeat(512)
  const stats = history(prefix + "A,12/31/25\n" + prefix + "B,12/31/25").get(
    "all"
  )!
  expect(stats.titles).toBe(2)
  expect(stats.busy[0]?.titles).toEqual([prefix + "…", prefix + "…"])
})
