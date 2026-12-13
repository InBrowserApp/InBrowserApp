import { describe, expect, it } from "vitest"
import { convertNumberToUppercase } from "./conversion"
import { readNumerals } from "./numerals"

describe("ordinary and digit-by-digit Chinese", () => {
  it.each([
    ["12", "十二", "一二"],
    ["10.01", "十点零一", "一〇点〇一"],
    ["1010", "一千零一十", "一〇一〇"],
    ["2026", "二千零二十六", "二〇二六"],
    ["-100000001.50", "负一亿零一点五零", "负一〇〇〇〇〇〇〇一点五〇"],
    ["100010001", "一亿零一万零一", "一〇〇〇一〇〇〇一"],
    ["0", "零", "〇"],
  ])("round-trips %s", (number, ordinary, digits) => {
    expect(convertNumberToUppercase(number, "simplified")).toMatchObject({
      ordinary,
      digits,
    })
    expect(readNumerals(ordinary, "ordinary")).toBe(number)
    expect(readNumerals(digits, "digits")).toBe(number)
  })

  it("uses traditional units and accepts variant spellings", () => {
    const value = convertNumberToUppercase("-200010005.02", "traditional")
    expect(value.ordinary).toBe("負二億零一萬零五點零二")
    expect(readNumerals("負兩億零一萬零五點零二", "ordinary")).toBe(
      "-200010005.02"
    )
    expect(readNumerals("一十二", "ordinary")).toBe("12")
    expect(readNumerals("  零〇七  ", "digits")).toBe("007")
    expect(readNumerals(" ", "digits")).toBe("")
    expect(convertNumberToUppercase("００７", "traditional").digits).toBe(
      "〇〇七"
    )
    expect(convertNumberToUppercase("-0.00", "traditional").ordinary).toBe(
      "零點零零"
    )
  })

  it.each([
    "十十",
    "一二三",
    "一百二",
    "一万〇",
    "一万点",
    "十一元",
    "十点百",
    "二十万三",
  ])("does not guess at %s", (text) => {
    expect(readNumerals(text, "ordinary")).toBeNull()
  })
  it("rejects units between digits", () => {
    expect(readNumerals("三十", "digits")).toBeNull()
  })
})
