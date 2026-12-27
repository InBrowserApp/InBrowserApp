import { expect, test } from "vitest"
import { analyze, label } from "./plot"

test("reads localized decimals, preserves original totals and scales each row separately", () => {
  const result = analyze("M1\t0,2\t0,3\t0,5\r\n\nM2;200;300;500", "de")
  expect(result).toMatchObject({
    kind: "valid",
    samples: [
      { name: "M1", sum: "1", shares: ["20 %", "30 %", "50 %"] },
      { name: "M2", sum: "1.000", shares: ["20 %", "30 %", "50 %"] },
    ],
  })
  expect(analyze("٠٫٥;٠;١٫٥", "ar")).toMatchObject({
    kind: "valid",
    samples: [{ total: 20000 }],
  })
  expect(label(" 7\u202e   k ")).toBe("7 k")
})

test("distinguishes exact endpoints from tiny shares and rounds a half up", () => {
  expect(
    analyze("1;0;0\n0.0001;999999999.9999;0\n1;2;19997", "en")
  ).toMatchObject({
    samples: [
      { name: "1", shares: ["100%", "0%", "0%"] },
      { name: "2", shares: ["<0.01%", ">99.99%", "0%"] },
      { name: "3", shares: ["0.01%", "0.01%", "99.99%"] },
    ],
  })
})

test("reports the source line even after blanks and rejects ambiguous or incomplete data", () => {
  for (const bad of [
    "-1",
    "1e2",
    "",
    "1,000",
    "23%",
    "0.00001",
    "1000000000",
    "NaN",
  ]) {
    expect(analyze("1;2;3\n\n0;" + bad + ";1", "en")).toEqual({
      kind: "invalid",
      line: 3,
    })
  }
  expect(analyze("X;2;3;4\n2;3;4", "en")).toEqual({ kind: "columns", line: 2 })
  expect(analyze("2;3;4\nX;2;3;4", "en")).toEqual({ kind: "columns", line: 2 })
  expect(analyze(";1;2;3", "en")).toEqual({ kind: "columns", line: 1 })
  expect(analyze("0;0;0", "en")).toEqual({ kind: "zero", line: 1 })
  expect(analyze(" \n", "en").kind).toBe("empty")
})

test("bounds the dataset without truncating it", () => {
  const row = "a".repeat(32) + ";1;2;3\n"
  expect(analyze(row.repeat(200), "en").kind).toBe("valid")
  for (const data of [row.repeat(201), "a" + row, " ".repeat(30001)])
    expect(analyze(data, "en").kind).toBe("limit")
})
