import { expect, test, vi } from "vitest"
import { parse } from "./diary"
import { example } from "../example"

const header = example.split("\n")[0]!
test("uses viewing dates, counts repeated films and separates unrated entries", () => {
  const result = parse("\uFEFF" + example.replaceAll("\n", "\r\n"))
  if (!(result instanceof Map)) throw Error(result)
  expect([...result.keys()]).toEqual(["all", "2025", "2024"])
  expect(result.get("all")).toMatchObject({
    views: 6,
    days: 5,
    rewatches: 2,
    rated: 5,
    stars: 21,
  })
  expect(result.get("2025")).toMatchObject({
    views: 3,
    days: 2,
    rewatches: 1,
    rated: 2,
    stars: 7.5,
  })
  expect(result.get("2024")!.months).toEqual([
    0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1,
  ])
  expect(result.get("all")!.ratings).toEqual([0, 0, 0, 0, 0, 0, 1, 2, 1, 1])
})

test("keeps bad dates outside years, counts only half-star ratings and explicit rewatches", () => {
  const row = (score: string, date: string) => `2025-01-01,"North,
South",1990,,${score},,tag,${date}`
  const result = parse(
    [
      header,
      row("0.5", "2023-02-29"),
      row("3.75", ""),
      row("5.0", "2025-02-28"),
      row("0", "2024-01-01"),
    ].join("\n")
  )
  if (!(result instanceof Map)) throw Error(result)
  expect([...result.keys()]).toEqual(["all", "2025", "2024", "undated"])
  expect(result.get("undated")).toMatchObject({
    views: 2,
    days: 0,
    rewatches: 0,
    rated: 1,
    stars: 0.5,
  })
  expect(result.get("all")).toMatchObject({
    views: 4,
    days: 2,
    rewatches: 0,
    rated: 2,
    stars: 5.5,
  })
})

test("rejects other exports, malformed rows and excessive diaries without partial results", () => {
  expect(parse(header)).toBe("empty")
  for (const input of [
    "",
    header + ",Review",
    header + ",Name",
    "Name,Watched Date",
    example + "\na,b",
    example + '\n"bad',
    example + "\n,,,,,,,",
  ])
    expect(parse(input)).toBe("invalid")
  expect(parse(header + "\n" + ",Film,,,,,,\n".repeat(100001))).toBe("limit")
})

test("reports decoding errors and oversized files in the worker", async () => {
  const worker = {
    onmessage: async (_event: { data: Blob }) => {},
    postMessage: vi.fn(),
  }
  vi.stubGlobal("self", worker)
  try {
    await import("../worker")
    await worker.onmessage({ data: new Blob([example]) })
    expect(worker.postMessage).toHaveBeenLastCalledWith(parse(example))
    await worker.onmessage({ data: new Blob([new Uint8Array([255])]) })
    expect(worker.postMessage).toHaveBeenLastCalledWith("invalid")
    await worker.onmessage({ data: { size: 16 * 1024 * 1024 + 1 } as Blob })
    expect(worker.postMessage).toHaveBeenLastCalledWith("limit")
  } finally {
    vi.unstubAllGlobals()
  }
})

test("keeps a spreadsheet-formatted date out of the timeline without losing its rating", () => {
  const source = [
    "\uFEFFName,Watched Date,Rewatch,Rating,Year,Tags,Date,Letterboxd URI",
    '"Film, ""Part 2""",03/04/21,Yes,4.5,1999,"home, family",2021-04-03,',
    '"Film, ""Part 2""",2020-12-31,,3,1999,,2021-01-03,',
  ].join("\r\n")
  const diary = parse(source)
  if (!(diary instanceof Map)) throw Error(diary)
  expect([...diary.keys()]).toEqual(["all", "2020", "undated"])
  expect(diary.get("all")).toMatchObject({
    views: 2,
    days: 1,
    rewatches: 1,
    rated: 2,
    stars: 7.5,
  })
  expect(diary.get("undated")).toMatchObject({
    views: 1,
    days: 0,
    rewatches: 1,
    rated: 1,
    stars: 4.5,
  })
  expect(diary.get("2020")?.months[11]).toBe(1)
})
