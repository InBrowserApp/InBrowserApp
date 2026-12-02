import { expect, test } from "vitest"
import { keywordQueries, textSpans } from "./match-text"

function excerpts(value: string, queries: string, matchCase = false) {
  return textSpans(value, keywordQueries(queries, matchCase), matchCase).map(
    ({ start, end }) => value.slice(start, end)
  )
}

test("merges overlaps and locates phrases that wrap across text lines", () => {
  const value = "Client: Jane Doe\naccount 8842\nJane Doe"
  expect(excerpts(value, "jane\nJane Doe\nDoe account\r\n8842\n")).toEqual([
    "Jane Doe\naccount",
    "8842",
    "Jane Doe",
  ])
})

test("maps compatibility glyphs and dehyphenation markers without losing offsets", () => {
  const value =
    "oﬃce Cafe\u0301 深圳华侨公司 Confi\u0002dential Confi\ufffedential ID id"
  expect(
    excerpts(value, "office\nCAFÉ\n深圳华侨公司\nConfidential\nID\nID")
  ).toEqual([
    "oﬃce",
    "Cafe\u0301",
    "深圳华侨公司",
    "Confi\u0002dential",
    "Confi\ufffedential",
    "ID",
    "id",
  ])
  expect(excerpts(value, "ID", true)).toEqual(["ID"])
  expect(excerpts("", "office")).toEqual([])
})

test("finds a visual-order Arabic or Hebrew phrase and keeps digits together", () => {
  const value =
    "لبق السري الحساب مقر 764319 ليمعلا مقر\nשוליים הערת 438902 אישי מספר ציבורי מבוא"
  expect(
    excerpts(value, "رقم الحساب السري\nرقم العميل 764319\nמספר אישי 438902")
  ).toEqual(["السري الحساب مقر", "764319 ليمعلا مقر", "438902 אישי מספר"])
})
