import { expect, test } from "vitest"
import { keywordQueries, matchRuns } from "./match-text"

test("fits overlapping phrases to their original spans across text runs and lines", () => {
  const runs = [
    { str: "Client: Jane ", hasEOL: false },
    { str: "Doe", hasEOL: true },
    { str: "account 8842", hasEOL: true },
    { str: "Jane Doe", hasEOL: false },
  ]
  const queries = keywordQueries("jane\nJane Doe\nDoe account\r\n8842\n", false)
  expect(matchRuns(runs, queries, false)).toEqual([
    {
      text: "Jane Doe account",
      parts: [
        { run: 0, start: 8, end: 13 },
        { run: 1, start: 0, end: 3 },
        { run: 2, start: 0, end: 7 },
      ],
    },
    { text: "8842", parts: [{ run: 2, start: 8, end: 12 }] },
    { text: "Jane Doe", parts: [{ run: 3, start: 0, end: 8 }] },
  ])
})

test("retains grapheme boundaries for ligatures, decomposed accents and Chinese text", () => {
  const runs = [{ str: "oﬃce Cafe\u0301 深圳华侨公司 ID id", hasEOL: false }]
  const queries = keywordQueries("office\nCAFÉ\n深圳华侨公司\nID\nID", false)
  expect(matchRuns(runs, queries, false).map(({ text }) => text)).toEqual([
    "oﬃce",
    "Cafe\u0301",
    "深圳华侨公司",
    "ID",
    "id",
  ])
  expect(
    matchRuns(runs, keywordQueries("ID", true), true).map(({ text }) => text)
  ).toEqual(["ID"])
  expect(matchRuns([], queries, false)).toEqual([])
})
