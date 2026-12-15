import { expect, test } from "vitest"
import { formatResult, weightedAverage } from "./average"

function calculate(input: string, lang = "en") {
  const result = weightedAverage(input, lang)
  if (result.kind !== "valid") throw new Error(result.kind)
  return result
}

test.each([
  ["80 40\n95 60", "en", "100"],
  ["80\t40%\r\n\r\n95\t60%", "en", "100"],
  ["80;2\n95;3", "en", "5"],
  ["80 0,4\n95 0,6", "de", "1"],
  ["８０　４０％\n９５；６０％", "ja", "100"],
  ["% 80 % 40\n% 95 % 60", "tr", "100"],
  ["80 %40\n95 %60", "tr", "100"],
  ["٨٠؛٤٠٪\n٩٥؛٦٠٪\u061c", "ar", "100"],
  ["80 % 40 %\n95 % 60 %", "fr", "100"],
  ["८० २\n९५ ३", "hi", "5"],
])("calculates proportional grade weights from %s", (input, lang, total) => {
  const result = calculate(input, lang)
  expect(result.average.toString()).toBe("89")
  expect(result.total.toString()).toBe(total)
  expect(result.count).toBe(2)
  expect(result.sum.eq(result.total.times(89))).toBe(true)
})

test.each([" ", "\u00a0", "\u2009", "\u202f"])(
  "preserves valid French grouping inside spreadsheet cells (%j)",
  (space) => {
    const result = calculate("1" + space + "200,5\t3\n2,5\t1", "fr")
    expect(formatResult(result.average, "fr")).toBe("901")
  }
)

test("rejects ambiguous rows and misplaced group separators", () => {
  expect(weightedAverage("1 200 3", "fr").kind).toBe("invalid")
  expect(weightedAverage("1 20,5\t3", "fr").kind).toBe("invalid")
  expect(weightedAverage("1 200\t3", "en").kind).toBe("invalid")
})

test("formats the local decimal separator", () => {
  expect(formatResult(calculate("12 3\n9 7").average, "de")).toBe("9,9")
  expect(formatResult(calculate("1 2\n0 1").average, "en")).toBe(
    "0.666666666666667"
  )
})

test("keeps small differences through cancellation and ignores zero weights", () => {
  const result = calculate("1e60 1\n−1.5 2\n-1e60 1\n900 0")
  expect(result.sum.toString()).toBe("-3")
  expect(result.average.toString()).toBe("-0.75")
  expect(result.count).toBe(4)
  expect(formatResult(calculate("1e-250 1e-120").sum, "en")).toBe("1e-370")
  expect(formatResult(calculate("9007199254740993 1").average, "en")).toBe(
    "9007199254740993"
  )
})

test.each([
  "40",
  "1 2 3",
  "invalid 2",
  "1 20%%",
  "80 40% %",
  "80 40 % %",
  "80 % % % 40",
  "%80% 40",
  "4\t",
  "1;2;3",
  "1\t\t2",
  "4 abc",
])("reports the original line of %s", (bad) => {
  expect(weightedAverage("1 2\n\n" + bad, "en")).toEqual({
    kind: "invalid",
    line: 3,
  })
})
test("distinguishes negative and all-zero weights from empty input", () => {
  expect(weightedAverage(" \n\r\n", "en")).toEqual({ kind: "empty" })
  expect(weightedAverage("1 0\n2 0", "en")).toEqual({ kind: "zero" })
  expect(weightedAverage("1 0\n2 −1", "en")).toEqual({
    kind: "negative",
    line: 2,
  })
})
