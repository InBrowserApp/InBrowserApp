import { expect, test } from "vitest"
import { parse } from "./library"
import { example } from "../example"

const header =
  "Author,Number of Pages,My Rating,Date Read,Exclusive Shelf,My Review"

test("counts read rows once, keeps undated entries and ignores unrated books", () => {
  const library = parse(example)
  if (typeof library === "string") throw new Error(library)
  expect([...library.keys()]).toEqual(["all", "2025", "2024", "undated"])
  expect(library.get("all")).toMatchObject({
    books: 6,
    pages: 1686n,
    withPages: 5,
    stars: 20,
    rated: 5,
  })
  expect(library.get("all")!.authors[0]).toEqual(["Jane Austen", 2])
  expect(library.get("2025")).toMatchObject({
    books: 2,
    pages: 550n,
    stars: 9,
    rated: 2,
  })
  expect(library.get("2025")!.months[0]).toBe(2)
  expect(library.get("undated")).toMatchObject({
    books: 1,
    rated: 0,
    withPages: 0,
  })
})

test("handles quoted reviews, Gregorian boundaries, missing fields and malformed dates", () => {
  const library = parse(
    [
      "\uFEFF" + header,
      '"River, A.",234,5,2024/2/29,read,"First line\r\n""quotes"""',
      "A,0,0,2023/2/29,read,",
      "B,12.5,6,2023-12-31,read,",
      "C,-4,3,2024/01/01,read,",
      ",3e3,,2023/12-31,read,",
      "D,20,,2025/01/01,currently-reading,",
      "E,7,,2025/01/01,to-read,",
      "F,9007199254740992,1,2024/00/01,read,",
      "G,123,1,2024/13/01,read,",
    ].join("\r\n")
  )
  if (typeof library === "string") throw new Error(library)
  expect(library.get("all")).toMatchObject({
    books: 7,
    pages: 357n,
    rated: 4,
    withPages: 2,
  })
  expect(library.get("all")!.authors).toEqual([
    ["River, A.", 1],
    ["A", 1],
    ["B", 1],
    ["C", 1],
    ["F", 1],
  ])
  expect(library.get("2024")!.months.slice(0, 2)).toEqual([1, 1])
  expect(library.get("2023")!.months[11]).toBe(1)
  expect(library.get("undated")!.books).toBe(4)
})

test("distinguishes malformed CSV, empty shelves and oversized exports", () => {
  for (const source of [
    "",
    header + ",Author",
    "Name,Date Read",
    header + "\nx,2",
    header + '\n"unfinished,1,2,,read,',
  ])
    expect(parse(source)).toBe("invalid")
  expect(parse(header)).toBe("empty")
  expect(parse(header + "\nA,2,5,,to-read,")).toBe("empty")
  expect(parse(header + "\n,,,,,\n".repeat(100001))).toBe("limit")
})
