import { expect, test } from "vitest"
import { decode, encode } from "./binary"

test.each([
  ["Hi", "01001000 01101001"],
  ["你", "11100100 10111101 10100000"],
  ["72", "00110111 00110010"],
  ["é", "11000011 10101001"],
  ["😀", "11110000 10011111 10011000 10000000"],
  ["\uFEFF", "11101111 10111011 10111111"],
  ["\u0000 \r\n", "00000000 00100000 00001101 00001010"],
])("round trips %j without losing bytes", (text, binary) => {
  const bits = binary.split(" ").length * 8
  expect(encode(text)).toEqual({ text, binary, bits })
  expect(decode(binary)).toEqual({ text, binary, bits })
  expect(decode(binary.replaceAll(" ", "")).text).toBe(text)
})
test("ignores separators in binary input only", () => {
  expect(decode("01\t00 1000\r\n01101001").text).toBe("Hi")
  expect(decode("  \n")).toEqual({ binary: "  \n", text: "", bits: 0 })
})
test("rejects malformed UTF-8, nonbinary input and incomplete characters", () => {
  expect(encode("\ud800").error).toBe("unicode")
  expect(decode("11000000 10101111").error).toBe("utf8")
  expect(decode("11110000").error).toBe("utf8")
  expect(decode("0100000x").error).toBe("digits")
  expect(decode("01000001 1")).toMatchObject({
    error: "incomplete",
    bits: 9,
    text: "",
  })
})
test("bounds the binary expansion by encoded byte length", () => {
  const text = "😀".repeat(16384)
  const { binary } = encode(text)
  expect(decode(binary).text).toBe(text)
  expect(encode(text + "a").error).toBe("limit")
  expect(encode("a".repeat(65537)).error).toBe("limit")
  expect(decode(binary + "0").error).toBe("limit")
  expect(decode(" ".repeat(1048577)).error).toBe("limit")
})
