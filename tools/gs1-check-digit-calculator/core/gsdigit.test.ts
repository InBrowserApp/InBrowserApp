import { expect, test } from "vitest"
import { inspectCode } from "./gsdigit"

// GS1 Barcode Syntax Dictionary, src/lint_csum.c
test("completes and verifies each GS1 length without dropping zeros", () => {
  for (const [length, valid, invalid] of [
    [8, "02345673", "12345673"],
    [12, "416000336108", "416000336109"],
    [13, "1234567890128", "1234567890129"],
    [14, "12345678901231", "12345678901232"],
    [18, "123456789012345675", "123456789012345670"],
  ] as const) {
    expect(inspectCode(valid.slice(0, -1), length)).toMatchObject({
      status: "added",
      completed: valid,
    })
    expect(inspectCode(valid, length)).toMatchObject({
      status: "valid",
      completed: valid,
    })
    expect(inspectCode(invalid, length)).toEqual({
      status: "mismatch",
      digit: inspectCode(invalid.slice(0, -1), length).digit,
    })
  }
})

test("uses the requested format to resolve ambiguous lengths", () => {
  expect(inspectCode("416000336108", 12).status).toBe("valid")
  expect(inspectCode("416000336108", 13).status).toBe("added")
  expect(inspectCode("416000336108", 14).status).toBe("length")
  expect(inspectCode("41600033610X", 12).status).toBe("digits")
  expect(inspectCode("0000000", 8)).toEqual({
    status: "added",
    digit: "0",
    completed: "00000000",
  })
})
